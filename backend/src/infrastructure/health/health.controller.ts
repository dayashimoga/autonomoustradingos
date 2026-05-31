import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { PrismaService } from '../database/prisma/prisma.service';
import { RedisService } from '../cache/redis.service';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'System health check' })
  async check() {
    const checks = await this.runChecks();
    const allHealthy = Object.values(checks).every(
      (c) => c.status === 'healthy',
    );

    return {
      status: allHealthy ? 'healthy' : 'degraded',
      service: 'atios-backend',
      version: '0.1.0',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      checks,
    };
  }

  @Get('ready')
  @ApiOperation({ summary: 'Readiness probe' })
  async readiness() {
    const checks = await this.runChecks();
    const ready = checks.database.status === 'healthy';
    return { ready, timestamp: new Date().toISOString() };
  }

  @Get('live')
  @ApiOperation({ summary: 'Liveness probe' })
  liveness() {
    return {
      alive: true,
      timestamp: new Date().toISOString(),
      memory: process.memoryUsage(),
    };
  }

  private async runChecks() {
    const [dbHealthy, redisHealthy] = await Promise.allSettled([
      this.checkDatabase(),
      this.redis.isHealthy(),
    ]);

    return {
      database: {
        status: dbHealthy.status === 'fulfilled' && dbHealthy.value ? 'healthy' : 'unhealthy',
      },
      redis: {
        status: redisHealthy.status === 'fulfilled' && redisHealthy.value ? 'healthy' : 'unhealthy',
      },
    };
  }

  private async checkDatabase(): Promise<boolean> {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return true;
    } catch {
      return false;
    }
  }
}
