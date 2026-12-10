import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/app.setup.js';
import { APP_CONFIG, type AppConfig } from '../src/config/app-config.js';
import { PrismaService } from '../src/prisma/prisma.service.js';

const config: AppConfig = {
  nodeEnv: 'test',
  port: 0,
  databaseUrl: 'postgresql://unused:unused@localhost:5432/unused',
  corsOrigins: ['http://localhost:9000'],
};

describe('API (e2e, database mocked)', () => {
  let app: INestApplication<App>;
  const isReady = vi.fn<() => Promise<boolean>>().mockResolvedValue(true);

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(APP_CONFIG)
      .useValue(config)
      .overrideProvider(PrismaService)
      .useValue({ isReady, onModuleDestroy: async () => undefined })
      .compile();

    app = moduleRef.createNestApplication();
    configureApp(app, config);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /health returns ok with CORS headers', async () => {
    const response = await request(app.getHttpServer())
      .get('/health')
      .set('Origin', 'http://localhost:9000')
      .expect(200);
    expect(response.body).toMatchObject({ status: 'ok' });
    expect(response.headers['access-control-allow-origin']).toBe('http://localhost:9000');
  });

  it('GET /health/ready returns 503 when the database is down', async () => {
    isReady.mockResolvedValueOnce(false);
    const response = await request(app.getHttpServer()).get('/health/ready').expect(503);
    expect(response.body).toMatchObject({ status: 'error', checks: { database: 'down' } });
  });

  it('serves the OpenAPI document', async () => {
    const response = await request(app.getHttpServer()).get('/docs-json').expect(200);
    expect(response.body).toHaveProperty(['paths', '/health']);
  });
});
