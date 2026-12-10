const DEFAULT_API_BASE_URL = 'http://localhost:3000';

/** Base URL of the SchoolApp API, from QCLI_API_BASE_URL (apps/web/.env). */
export const apiBaseUrl: string = (
  import.meta.env.QCLI_API_BASE_URL ?? DEFAULT_API_BASE_URL
).replace(/\/+$/, '');
