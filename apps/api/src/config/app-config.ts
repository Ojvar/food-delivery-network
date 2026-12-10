import { existsSync } from 'node:fs';

export const APP_CONFIG = Symbol('APP_CONFIG');

const NODE_ENVS = ['development', 'test', 'production'] as const;
export type NodeEnv = (typeof NODE_ENVS)[number];

export interface AppConfig {
  nodeEnv: NodeEnv;
  port: number;
  databaseUrl: string;
  corsOrigins: string[];
}

export type RawEnv = Record<string, string | undefined>;

function isNodeEnv(value: string): value is NodeEnv {
  return (NODE_ENVS as readonly string[]).includes(value);
}

/** Validates raw environment variables and returns a typed configuration object. */
export function validateConfig(env: RawEnv): AppConfig {
  const errors: string[] = [];

  const nodeEnvRaw = env['NODE_ENV'] ?? 'development';
  if (!isNodeEnv(nodeEnvRaw)) {
    errors.push(`NODE_ENV must be one of: ${NODE_ENVS.join(', ')}`);
  }

  const portRaw = env['PORT'] ?? '3000';
  const port = Number(portRaw);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    errors.push('PORT must be an integer between 1 and 65535');
  }

  const databaseUrl = env['DATABASE_URL'] ?? '';
  if (!/^postgres(ql)?:\/\//.test(databaseUrl)) {
    errors.push('DATABASE_URL must be a postgresql:// connection string');
  }

  const corsOrigins = (env['CORS_ORIGINS'] ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);

  if (errors.length > 0) {
    throw new Error(`Invalid environment configuration:\n - ${errors.join('\n - ')}`);
  }

  return {
    nodeEnv: nodeEnvRaw as NodeEnv,
    port,
    databaseUrl,
    corsOrigins,
  };
}

/** Loads `.env` from the working directory (if present) and validates process.env. */
export function loadConfig(envFile = '.env'): AppConfig {
  if (existsSync(envFile)) {
    process.loadEnvFile(envFile);
  }
  return validateConfig(process.env);
}
