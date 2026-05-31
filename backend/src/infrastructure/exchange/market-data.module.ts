import { Module } from '@nestjs/common';
import { MarketDataService } from './market-data.service';
import { PrismaModule } from '../database/prisma/prisma.module';
import { RedisModule } from '../cache/redis.module';

@Module({
  imports: [PrismaModule, RedisModule],
  providers: [MarketDataService],
  exports: [MarketDataService],
})
export class MarketDataModule {}
