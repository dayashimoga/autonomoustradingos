import { Controller, Get, Post, Body, Logger } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { PrismaService } from '../../infrastructure/database/prisma/prisma.service';

@ApiTags('Risk')
@Controller('risk')
export class RiskController {
  private readonly logger = new Logger(RiskController.name);

  constructor(private readonly prisma: PrismaService) {}

  @Get('profile')
  @ApiOperation({ summary: 'Get current active risk profile' })
  async getRiskProfile() {
    let profile = await this.prisma.riskProfile.findFirst({
      where: { isActive: true },
    });

    if (!profile) {
      // Seed default active institutional-grade risk profile
      profile = await this.prisma.riskProfile.create({
        data: {
          name: 'Conservative Growth Risk Profile',
          maxPositionSize: 0.1, // 10% max allocation per asset
          maxExposure: 0.8,     // 80% max exposure limits
          maxDrawdown: 0.05,    // 5% max drawdowns limit
          dailyLossLimit: 2000,
          weeklyLossLimit: 8000,
          monthlyLossLimit: 20000,
          circuitBreakerState: 'CLOSED',
          isActive: true,
        },
      });
    }

    return { success: true, data: profile };
  }

  @Get('events')
  @ApiOperation({ summary: 'Get recent risk limit events or circuit breaches' })
  async getRiskEvents() {
    const events = await this.prisma.riskEvent.findMany({
      orderBy: { occurredAt: 'desc' },
      take: 10,
    });

    // If empty, seed a warning event as demonstration
    if (events.length === 0) {
      const demoEvent = await this.prisma.riskEvent.create({
        data: {
          eventType: 'LIMIT_BREACH',
          severity: 'WARNING',
          limitType: 'POSITION_LIMIT',
          currentValue: 0.12,
          limitValue: 0.10,
          action: 'AUTOMATIC_REBALANCING_TRIGGERED',
          details: { ticker: 'BTCUSDT', message: 'BTC allocation reached 12%, triggering 2% trimming rebalance' },
        },
      });
      return { success: true, data: [demoEvent] };
    }

    return { success: true, data: events };
  }

  @Post('circuit-breaker/toggle')
  @ApiOperation({ summary: 'Manual override to trigger or clear system circuit breakers (Safe Mode)' })
  async toggleCircuitBreaker(@Body() body: { state: 'OPEN' | 'CLOSED'; reason: string }) {
    const profile = await this.prisma.riskProfile.findFirst({
      where: { isActive: true },
    });

    if (!profile) {
      return { success: false, error: 'No active risk profile found' };
    }

    const updated = await this.prisma.riskProfile.update({
      where: { id: profile.id },
      data: { circuitBreakerState: body.state },
    });

    // Create risk event log
    await this.prisma.riskEvent.create({
      data: {
        riskProfileId: profile.id,
        eventType: 'CIRCUIT_BREAKER',
        severity: body.state === 'OPEN' ? 'CRITICAL' : 'WARNING',
        action: body.state === 'OPEN' ? 'MANUAL_EMERGENCY_HALT' : 'MANUAL_CLEAR',
        details: { reason: body.reason },
      },
    });

    // Write immutable audit log
    await this.prisma.auditRecord.create({
      data: {
        action: 'RISK_OVERRIDE',
        resourceType: 'RiskProfile',
        resourceId: profile.id,
        newValue: { circuitBreakerState: body.state, reason: body.reason },
        details: { message: `Circuit breaker manual state toggle to ${body.state}` },
      },
    });

    return { success: true, data: updated };
  }
}
