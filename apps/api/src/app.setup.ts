import type { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import type { AppConfig } from './config/app-config.js';

/** Applies cross-cutting HTTP configuration shared by main.ts and e2e tests. */
export function configureApp(app: INestApplication, config: AppConfig): void {
  app.enableCors({ origin: config.corsOrigins });
  app.enableShutdownHooks();

  const document = SwaggerModule.createDocument(
    app,
    new DocumentBuilder().setTitle('SchoolApp API').setVersion('0.0.1').build(),
  );
  SwaggerModule.setup('docs', app, document);
}
