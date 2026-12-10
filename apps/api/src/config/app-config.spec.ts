import { validateConfig } from './app-config.js';

const validEnv = {
  NODE_ENV: 'test',
  PORT: '4000',
  DATABASE_URL: 'postgresql://user:pass@localhost:5432/db',
  CORS_ORIGINS: 'http://localhost:9000, http://example.test',
};

describe('validateConfig', () => {
  it('returns a typed config for valid input', () => {
    expect(validateConfig(validEnv)).toEqual({
      nodeEnv: 'test',
      port: 4000,
      databaseUrl: 'postgresql://user:pass@localhost:5432/db',
      corsOrigins: ['http://localhost:9000', 'http://example.test'],
    });
  });

  it('applies defaults for optional values', () => {
    const config = validateConfig({ DATABASE_URL: validEnv.DATABASE_URL });
    expect(config.nodeEnv).toBe('development');
    expect(config.port).toBe(3000);
    expect(config.corsOrigins).toEqual([]);
  });

  it('rejects missing DATABASE_URL and invalid values', () => {
    expect(() => validateConfig({ NODE_ENV: 'staging', PORT: 'abc' })).toThrow(
      /NODE_ENV[\s\S]*PORT[\s\S]*DATABASE_URL/,
    );
  });
});
