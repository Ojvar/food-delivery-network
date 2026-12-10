/** Overall service status reported by the API health endpoints. */
export type HealthStatus = 'ok' | 'error';

/** Response body of `GET /health` (liveness) and `GET /health/ready` (readiness). */
export interface HealthResponse {
  status: HealthStatus;
  /** ISO-8601 timestamp of when the check ran. */
  timestamp: string;
  /** Dependency checks; present on the readiness endpoint only. */
  checks?: {
    database: 'up' | 'down';
  };
}
