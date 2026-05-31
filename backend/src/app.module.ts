import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CqrsModule } from '@nestjs/cqrs';
import { ScheduleModule } from '@nestjs/schedule';
import { HealthModule } from './infrastructure/health/health.module';
import { PrismaModule } from './infrastructure/database/prisma/prisma.module';
import { RedisModule } from './infrastructure/cache/redis.module';
import { MarketDataModule } from './infrastructure/exchange/market-data.module';
import { MarketController } from './presentation/http/market.controller';
import { StrategyController } from './presentation/http/strategy.controller';
import { PortfolioController } from './presentation/http/portfolio.controller';
import { RiskController } from './presentation/http/risk.controller';
import { TradeController } from './presentation/http/trade.controller';
import { ExplainabilityController } from './presentation/http/explainability.controller';
import { SystemController } from './presentation/http/system.controller';

@Module({
  imports: [
    // Configuration — loads .env
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '../.env'],
    }),

    // CQRS — Command/Query/Event bus
    CqrsModule.forRoot(),

    // Scheduler — cron jobs, intervals
    ScheduleModule.forRoot(),

    // Infrastructure modules
    PrismaModule,
    RedisModule,
    HealthModule,
    MarketDataModule,
  ],
  controllers: [
    MarketController,
    StrategyController,
    PortfolioController,
    RiskController,
    TradeController,
    ExplainabilityController,
    SystemController,
  ],
})
export class AppModule {}
