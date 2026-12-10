import type { HealthResponse } from '@schoolapp/shared';
import { apiBaseUrl } from '@/config';

export interface HealthCheckResult {
  httpStatus: number;
  body: HealthResponse;
}

function isHealthResponse(value: unknown): value is HealthResponse {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return (
    (record['status'] === 'ok' || record['status'] === 'error') &&
    typeof record['timestamp'] === 'string'
  );
}

/** Calls an API health endpoint. 503 responses still carry a HealthResponse body. */
export async function fetchHealth(path: '/health' | '/health/ready'): Promise<HealthCheckResult> {
  const response = await fetch(`${apiBaseUrl}${path}`, { headers: { Accept: 'application/json' } });
  const body: unknown = await response.json();
  if (!isHealthResponse(body)) {
    throw new Error(`Unexpected response from ${path} (HTTP ${response.status})`);
  }
  return { httpStatus: response.status, body };
}
