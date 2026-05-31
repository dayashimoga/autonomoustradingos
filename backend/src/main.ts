import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import helmet from 'helmet';
import compression from 'compression';
import { AppModule } from './app.module';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn', 'log', 'debug', 'verbose'],
  });

  // Security
  app.use(helmet());
  app.use(compression());

  // CORS
  app.enableCors({
    origin: [
      'http://localhost:3000',
      process.env.FRONTEND_URL || '',
    ].filter(Boolean),
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  // API prefix
  app.setGlobalPrefix('api/v1');

  // Swagger documentation
  const swaggerConfig = new DocumentBuilder()
    .setTitle('ATIOS API')
    .setDescription(
      'Autonomous Trading Intelligence Operating System — ' +
      'Transparent, explainable, auditable trading intelligence platform. ' +
      'DISCLAIMER: Does NOT guarantee profits, accuracy, or returns.',
    )
    .setVersion('0.1.0')
    .addBearerAuth()
    .addTag('Health', 'System health checks')
    .addTag('Auth', 'Authentication and authorization')
    .addTag('Market', 'Market data and intelligence')
    .addTag('Strategy', 'Strategy management')
    .addTag('Trade', 'Trade execution and lifecycle')
    .addTag('Portfolio', 'Portfolio management')
    .addTag('Risk', 'Risk management')
    .addTag('Forecast', 'Forecasting engine')
    .addTag('Audit', 'Audit trail')
    .addTag('System', 'System intelligence')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  // Connect NATS microservice
  const natsUrl = process.env.NATS_URL || 'nats://localhost:4222';
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.NATS,
    options: {
      servers: [natsUrl],
      queue: 'atios-backend',
    },
  });

  await app.startAllMicroservices();

  const port = process.env.PORT || 3001;
  await app.listen(port);

  logger.log(`🚀 ATIOS Backend running on http://localhost:${port}`);
  logger.log(`📚 Swagger docs at http://localhost:${port}/docs`);
  logger.log(`📡 NATS connected to ${natsUrl}`);
}

bootstrap();
