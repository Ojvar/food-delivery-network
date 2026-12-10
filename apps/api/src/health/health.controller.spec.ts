import { ServiceUnavailableException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service.js';
import { HealthController } from './health.controller.js';

describe('HealthController', () => {
  const isReady = vi.fn<() => Promise<boolean>>();
  let controller: HealthController;

  beforeEach(async () => {
    isReady.mockReset();
    const moduleRef = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [{ provide: PrismaService, useValue: { isReady } }],
    }).compile();
    controller = moduleRef.get(HealthController);
  });

  it('reports liveness', () => {
    const result = controller.getLiveness();
    expect(result.status).toBe('ok');
    expect(Number.isNaN(Date.parse(result.timestamp))).toBe(false);
  });

  it('reports ready when the database is up', async () => {
    isReady.mockResolvedValue(true);
    const result = await controller.getReadiness();
    expect(result.status).toBe('ok');
    expect(result.checks?.database).toBe('up');
  });

  it('throws 503 when the database is down', async () => {
    isReady.mockResolvedValue(false);
    await expect(controller.getReadiness()).rejects.toBeInstanceOf(ServiceUnavailableException);
  });
});
