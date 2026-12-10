import { Controller, Get, Inject, ServiceUnavailableException } from '@nestjs/common';
import {
  ApiOkResponse,
  ApiOperation,
  ApiServiceUnavailableResponse,
  ApiTags,
} from '@nestjs/swagger';
import { PrismaService } from '../prisma/prisma.service.js';
import { HealthChecksDto, HealthResponseDto } from './health.dto.js';

@ApiTags('health')
@Controller('health')
export class HealthController {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  @Get()
  @ApiOperation({ summary: 'Liveness: the API process is up' })
  @ApiOkResponse({ type: HealthResponseDto })
  getLiveness(): HealthResponseDto {
    return new HealthResponseDto({ status: 'ok', timestamp: new Date().toISOString() });
  }

  @Get('ready')
  @ApiOperation({ summary: 'Readiness: the API can reach its dependencies (PostgreSQL)' })
  @ApiOkResponse({ type: HealthResponseDto })
  @ApiServiceUnavailableResponse({ type: HealthResponseDto })
  async getReadiness(): Promise<HealthResponseDto> {
    const databaseUp = await this.prisma.isReady();
    const body = new HealthResponseDto({
      status: databaseUp ? 'ok' : 'error',
      timestamp: new Date().toISOString(),
      checks: new HealthChecksDto({ database: databaseUp ? 'up' : 'down' }),
    });
    if (!databaseUp) {
      throw new ServiceUnavailableException(body);
    }
    return body;
  }
}
