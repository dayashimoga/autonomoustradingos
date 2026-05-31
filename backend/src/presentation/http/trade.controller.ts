import { Controller, Get, Param, Logger } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { PrismaService } from '../../infrastructure/database/prisma/prisma.service';

@ApiTags('Trade')
@Controller('trades')
export class TradeController {
  private readonly logger = new Logger(TradeController.name);

  constructor(private readonly prisma: PrismaService) {}

  @Get()
  @ApiOperation({ summary: 'List all historical and active trades' })
  async getTrades() {
    const trades = await this.prisma.trade.findMany({
      include: {
        asset: true,
      },
      orderBy: { detectedAt: 'desc' },
    });

    // Seed demo trade if empty
    if (trades.length === 0) {
      const asset = await this.prisma.asset.findFirst({ where: { ticker: 'BTCUSDT' } });
      const strategy = await this.prisma.strategy.findFirst();

      if (asset) {
        const demoTrade = await this.prisma.trade.create({
          data: {
            assetId: asset.id,
            strategyId: strategy?.id || undefined,
            direction: 'LONG',
            lifecycleState: 'CLOSED',
            quantity: 0.5,
            entryPrice: 91288,
            exitPrice: 92135,
            stopLoss: 89500,
            takeProfit: 95000,
            commission: 4.5,
            slippage: 0.2,
            pnl: 423.5,
            pnlPercentage: 0.92,
            confidence: 0.88,
            riskScore: 2.1,
            tradingMode: 'PAPER',
            entryReason: 'RSI oversold crossover in 1H chart. Regime stability bullish.',
            exitReason: 'Reached dynamic risk profit targets.',
            detectedAt: new Date(Date.now() - 3600000 * 4), // 4h ago
            executedAt: new Date(Date.now() - 3600000 * 3.9),
            closedAt: new Date(Date.now() - 3600000 * 0.5),
          },
        });

        // Add lifecycle history events
        await this.prisma.tradeLifecycleEvent.create({
          data: {
            tradeId: demoTrade.id,
            fromState: 'DETECTED',
            toState: 'EXECUTED',
            reason: 'Order fully filled on Binance adapter.',
          },
        });

        await this.prisma.tradeLifecycleEvent.create({
          data: {
            tradeId: demoTrade.id,
            fromState: 'EXECUTED',
            toState: 'CLOSED',
            reason: 'Profit target execution completed.',
          },
        });

        return {
          success: true,
          data: await this.prisma.trade.findMany({
            include: { asset: true },
            orderBy: { detectedAt: 'desc' },
          }),
        };
      }
    }

    return { success: true, data: trades };
  }

  @Get(':id/lifecycle')
  @ApiOperation({ summary: 'Get state machine transitions for a specific trade' })
  async getLifecycleEvents(@Param('id') id: string) {
    const events = await this.prisma.tradeLifecycleEvent.findMany({
      where: { tradeId: id },
      orderBy: { occurredAt: 'asc' },
    });
    return { success: true, data: events };
  }
}
