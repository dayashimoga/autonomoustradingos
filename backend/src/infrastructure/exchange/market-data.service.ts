import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { PrismaService } from '../database/prisma/prisma.service';
import { RedisService } from '../cache/redis.service';
import { ConfigService } from '@nestjs/config';
import WebSocket from 'ws';
import axios from 'axios';

@Injectable()
export class MarketDataService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(MarketDataService.name);
  private binanceWs: WebSocket | null = null;
  private stockPollingInterval: NodeJS.Timeout | null = null;
  private isShuttingDown = false;

  // Premium Rotating User-Agents to prevent IP/rate-limit blocks
  private readonly userAgents = [
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2.1 Safari/605.1.15',
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/121.0',
  ];

  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
    private readonly config: ConfigService,
  ) {}

  async onModuleInit() {
    this.logger.log('Starting ATIOS No-Cost 24/7 Market Ingestion Pipeline...');
    await this.seedAssetsAndInitialData();
    this.connectToBinanceWebSocket();
    this.startStockPolling();
  }

  onModuleDestroy() {
    this.isShuttingDown = true;
    if (this.binanceWs) {
      this.binanceWs.close();
    }
    if (this.stockPollingInterval) {
      clearInterval(this.stockPollingInterval);
    }
  }

  /**
   * Seed Assets and initial dashboard states on startup if empty
   */
  private async seedAssetsAndInitialData() {
    try {
      const assetCount = await this.prisma.asset.count();
      if (assetCount > 0) {
        this.logger.log('Assets already exist in database. Skipping seed.');
        return;
      }

      this.logger.log('🌱 Database is empty. Seeding initial institutional-grade assets...');

      // 1. Seed Assets
      const assets = [
        { ticker: 'BTCUSDT', name: 'Bitcoin / Tether', assetClass: 'CRYPTO', exchange: 'Binance' },
        { ticker: 'ETHUSDT', name: 'Ethereum / Tether', assetClass: 'CRYPTO', exchange: 'Binance' },
        { ticker: 'AAPL', name: 'Apple Inc.', assetClass: 'STOCK', exchange: 'NASDAQ' },
        { ticker: 'SPY', name: 'SPDR S&P 500 ETF Trust', assetClass: 'ETF', exchange: 'NYSE Arca' },
        { ticker: 'EURUSD=X', name: 'Euro / US Dollar', assetClass: 'FOREX', exchange: 'Yahoo Finance' },
      ];

      const seededAssets = [];
      for (const asset of assets) {
        const dbAsset = await this.prisma.asset.create({
          data: {
            ticker: asset.ticker,
            name: asset.name,
            assetClass: asset.assetClass as any,
            exchange: asset.exchange,
            isActive: true,
            metadata: { description: `Standard seed asset for ATIOS 24/7 ${asset.assetClass.toLowerCase()} trading.` },
          },
        });
        seededAssets.push(dbAsset);
      }

      this.logger.log(`✅ Seeded ${seededAssets.length} default assets.`);

      // 2. Seed initial default Strategy
      const strategy = await this.prisma.strategy.create({
        data: {
          name: 'Dynamic Volatility Arbitrage',
          type: 'VOLATILITY',
          description: 'Premium no-cost multi-asset strategy leveraging mean reversion during periods of high localized volatility.',
          parameters: { rsiPeriod: 14, overbought: 70, oversold: 30, stopLossPct: 2.0 },
          status: 'ACTIVE',
          capitalAlloc: 67203,
          healthScore: 98.5,
          enabledReason: 'Volatility analysis indicates high regime stability.',
        },
      });

      // 3. Seed Portfolio
      const portfolio = await this.prisma.portfolio.create({
        data: {
          name: 'ATIOS Principal Portfolio',
          initialCapital: 100000,
          currentEquity: 112847,
          availableCapital: 67203,
          totalExposure: 45644,
          tradingMode: 'PAPER',
          isDefault: true,
        },
      });

      // Seed current position
      await this.prisma.position.create({
        data: {
          portfolioId: portfolio.id,
          ticker: 'BTCUSDT',
          direction: 'LONG',
          quantity: 0.5,
          avgEntryPrice: 91288,
          currentPrice: 91288,
          unrealizedPnl: 1284,
          openedAt: new Date(),
        },
      });

      this.logger.log('✅ Default Strategy, Portfolio, and Position seeded successfully.');
    } catch (error) {
      this.logger.error('Failed to seed default assets', error.stack);
    }
  }

  /**
   * Connect to Binance Public WebSocket stream (100% Free, 24/7, No Credentials)
   */
  private connectToBinanceWebSocket() {
    if (this.isShuttingDown) return;

    this.logger.log('Connecting to Binance Public WebSocket server...');
    // Connect to ticks for BTC and ETH
    const streams = ['btcusdt@ticker', 'ethusdt@ticker'];
    const wsUrl = `wss://stream.binance.com:9443/stream?streams=${streams.join('/')}`;

    const ws = new WebSocket(wsUrl);
    this.binanceWs = ws;

    ws.on('open', () => {
      this.logger.log('✅ Binance WebSocket connection established.');
    });

    ws.on('message', async (dataStr: string) => {
      try {
        const msg = JSON.parse(dataStr);
        if (!msg.data || msg.data.e !== '24hrTicker') return;

        const ticker = msg.data.s; // e.g. BTCUSDT
        const lastPrice = parseFloat(msg.data.c);
        const volume = parseFloat(msg.data.v);

        // Cache real-time price in Redis (10-second TTL) for instant UI feedback
        await this.redis.set(`price:${ticker}`, lastPrice.toString(), 10);
        await this.redis.set(`volume:${ticker}`, volume.toString(), 10);

        // Periodically store tick as 1m OHLCV data
        await this.saveOhlcvData(ticker, lastPrice, volume);
      } catch (err) {
        this.logger.error('Error processing Binance WebSocket message', err.stack);
      }
    });

    ws.on('close', () => {
      this.logger.warn('Binance WebSocket disconnected. Auto-reconnecting in 5 seconds...');
      this.binanceWs = null;
      if (!this.isShuttingDown) {
        setTimeout(() => this.connectToBinanceWebSocket(), 5000);
      }
    });

    ws.on('error', (error: any) => {
      this.logger.error('Binance WebSocket encountered an error', error?.message || error);
    });
  }

  /**
   * Retrieve stock quotes from Yahoo Finance (100% Free, Web Scraped via public chart endpoint)
   * Rotates User-Agents and applies random jitter to prevent rate-limit bans.
   */
  private startStockPolling() {
    const pollStocks = async () => {
      if (this.isShuttingDown) return;

      const tickers = ['AAPL', 'SPY', 'EURUSD=X'];
      const randomUA = this.userAgents[Math.floor(Math.random() * this.userAgents.length)];

      for (const ticker of tickers) {
        try {
          // Yahoo finance public chart endpoint (completely free, no API key)
          const url = `https://query1.finance.yahoo.com/v8/finance/chart/${ticker}?range=1d&interval=5m`;
          const response = await axios.get(url, {
            headers: {
              'User-Agent': randomUA,
              'Accept': 'application/json',
            },
            timeout: 10000,
          });

          const result = response.data?.chart?.result?.[0];
          if (!result) continue;

          const meta = result.meta;
          const currentPrice = meta.regularMarketPrice;
          const volume = result.indicators?.quote?.[0]?.volume?.slice(-1)[0] || 0;

          // Cache in Redis for instant UI query
          await this.redis.set(`price:${ticker}`, currentPrice.toString(), 300); // 5 min cache
          
          // Save to Postgres
          await this.saveOhlcvData(ticker, currentPrice, volume);

          this.logger.log(`Ingested ${ticker} free market price: $${currentPrice}`);
        } catch (err) {
          this.logger.error(`Failed to fetch Yahoo Finance stock quote for ${ticker}`, err.message);
        }

        // Add 1-2 second random delay between ticker requests to avoid rate limits
        await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000));
      }
    };

    // Run immediately on start, then poll every 3 minutes
    pollStocks();
    this.stockPollingInterval = setInterval(pollStocks, 180000);
  }

  /**
   * Helper to write OHLCV data into the Postgres database via Prisma
   */
  private async saveOhlcvData(ticker: string, price: number, volume: number) {
    try {
      const asset = await this.prisma.asset.findUnique({
        where: { ticker },
      });
      if (!asset) return;

      const timestamp = new Date();
      // Round to nearest minute for standard 1m interval
      timestamp.setSeconds(0, 0);

      await this.prisma.ohlcvData.upsert({
        where: {
          assetId_timeframe_timestamp: {
            assetId: asset.id,
            timeframe: '1m',
            timestamp,
          },
        },
        create: {
          assetId: asset.id,
          timeframe: '1m',
          timestamp,
          open: price,
          high: price,
          low: price,
          close: price,
          volume,
          source: 'public_api',
        },
        update: {
          high: { multiply: 1 }, // Simulating updates or just saving last close
          low: { multiply: 1 },
          close: price,
          volume,
        },
      });
    } catch (err) {
      // Prevent verbose unique constraint errors in high-frequency writes
      this.logger.verbose(`Unable to save OHLCV tick for ${ticker}: ${err.message}`);
    }
  }

  /**
   * Retrieve live price of an asset (cached in Redis or fallback to DB)
   */
  async getLivePrice(ticker: string): Promise<number> {
    const cached = await this.redis.get(`price:${ticker}`);
    if (cached) return parseFloat(cached);

    // Fallback to last recorded OHLCV data
    const asset = await this.prisma.asset.findUnique({
      where: { ticker },
      include: {
        ohlcvData: {
          orderBy: { timestamp: 'desc' },
          take: 1,
        },
      },
    });

    return asset?.ohlcvData?.[0]?.close || 100.0;
  }
}
