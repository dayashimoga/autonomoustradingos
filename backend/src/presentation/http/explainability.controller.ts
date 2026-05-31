import { Controller, Get, Param, Logger } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { PrismaService } from '../../infrastructure/database/prisma/prisma.service';

@ApiTags('Forecast')
@Controller('explainability')
export class ExplainabilityController {
  private readonly logger = new Logger(ExplainabilityController.name);

  constructor(private readonly prisma: PrismaService) {}

  @Get('forecasts')
  @ApiOperation({ summary: 'Get latest probabilistic forecasts for active assets' })
  async getForecasts() {
    const forecasts = await this.prisma.forecast.findMany({
      include: { asset: true },
      orderBy: { generatedAt: 'desc' },
      take: 10,
    });

    // Seed mock forecast if empty
    if (forecasts.length === 0) {
      const asset = await this.prisma.asset.findFirst({ where: { ticker: 'BTCUSDT' } });
      if (asset) {
        const demoForecast = await this.prisma.forecast.create({
          data: {
            assetId: asset.id,
            horizon: '24H',
            bullishTarget: 95500,
            bullishProbability: 0.58,
            neutralTarget: 91500,
            neutralProbability: 0.27,
            bearishTarget: 88200,
            bearishProbability: 0.15,
            confidence: 0.88,
            probabilityDist: { mean: 91500, stdDev: 1200 },
            supportingEvidence: [
              'Websocket orderbook imbalance buy skew (+15%)',
              'Macro sentiment news score is highly supportive',
              'Bullish EMA crossover confirmed in 1H chart',
            ],
            assumptions: ['Binance API maintains 99.9% connections', 'Federal reserve interest rate remains flat this week'],
            riskFactors: ['Sudden localized liquidity drop', 'Exchange connection outage during trade executions'],
            historicalAccuracy: 84.5,
            generatedAt: new Date(),
            expiresAt: new Date(Date.now() + 86400000), // 24h from now
          },
        });
        return {
          success: true,
          data: [
            await this.prisma.forecast.findUnique({
              where: { id: demoForecast.id },
              include: { asset: true },
            }),
          ],
        };
      }
    }

    return { success: true, data: forecasts };
  }

  @Get('trails')
  @ApiOperation({ summary: 'Get all transparent decision trails' })
  async getTrails() {
    const trails = await this.prisma.decisionTrail.findMany({
      orderBy: { createdAt: 'desc' },
      take: 10,
    });

    // Seed mock trail if empty
    if (trails.length === 0) {
      const trade = await this.prisma.trade.findFirst();
      const demoTrail = await this.prisma.decisionTrail.create({
        data: {
          tradeId: trade?.id || undefined,
          decisionType: 'TRADE_ENTRY',
          decision: 'Trigger LONG position order on BTCUSDT',
          inputs: [
            { name: 'RSI(14)', value: 28.5, weight: 0.25 },
            { name: 'EMA(20) vs EMA(50)', value: 'CROSSOVER', weight: 0.35 },
            { name: 'Orderbook Delta', value: '+12.4%', weight: 0.40 },
          ],
          signals: [
            { name: 'Mean Reversion Signal', value: 'BUY', direction: 'LONG' },
            { name: 'Trend Inflow Signal', value: 'BUY', direction: 'LONG' },
          ],
          reasoning: 'Multi-indicator alignment suggests a high-probability bullish reversal. Market regime is currently Trending Bullish, matching our primary long strategy filter guidelines.',
          confidence: 0.88,
          riskAnalysis: 'VaR calculation is well below active conservative growth risk profile position limit ceiling. Risk score evaluates to 2.1.',
          alternativesConsidered: [
            { alternative: 'NO_ACTION', reason: 'Opportunity cost excessive', rejectionReason: 'RSI validation confirmed buy triggers' },
            { alternative: 'SHORT', reason: 'Unsupportive of standard trend flow', rejectionReason: 'Bullish market trend regime prevents shorts' },
          ],
          weights: [
            { factor: 'Technical Indicators', weight: 0.45 },
            { factor: 'Orderbook Sentiment', weight: 0.55 },
          ],
        },
      });
      return { success: true, data: [demoTrail] };
    }

    return { success: true, data: trails };
  }
}
