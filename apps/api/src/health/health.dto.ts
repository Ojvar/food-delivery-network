import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import type { HealthResponse, HealthStatus } from '@schoolapp/shared';

type HealthChecks = NonNullable<HealthResponse['checks']>;

export class HealthChecksDto implements HealthChecks {
  @ApiProperty({ enum: ['up', 'down'] })
  readonly database!: HealthChecks['database'];

  constructor(data: HealthChecks) {
    Object.assign(this, data);
  }
}

export class HealthResponseDto implements HealthResponse {
  @ApiProperty({ enum: ['ok', 'error'] })
  readonly status!: HealthStatus;

  @ApiProperty({ example: '2026-01-01T00:00:00.000Z' })
  readonly timestamp!: string;

  @ApiPropertyOptional({ type: HealthChecksDto })
  readonly checks?: HealthChecksDto;

  constructor(data: HealthResponse) {
    Object.assign(this, data);
  }
}
