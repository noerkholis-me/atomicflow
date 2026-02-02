import { InternalServerErrorException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { createProxyMiddleware } from 'http-proxy-middleware';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('ApiGateway');

  const configService = app.get(ConfigService);

  const proxyConfigs = [
    { path: '/api/auth', env: 'AUTH_SERVICE_URL' },
    { path: '/api/expense', env: 'EXPENSE_SERVICE_URL' },
    { path: '/api/attendance', env: 'ATTENDANCE_SERVICE_URL' },
  ];

  proxyConfigs.forEach((config) => {
    const target = configService.get<string>(config.env);

    if (!target) {
      logger.error(`❌ ${config.env} is not defined`);
      throw new InternalServerErrorException(
        `Missing proxy config: ${config.env}`,
      );
    }

    app.use(
      config.path,
      createProxyMiddleware({
        target,
        changeOrigin: true,
        pathRewrite: {
          '^/': `${config.path}/`,
        },
        on: {
          error: (err, req, res) => {
            logger.error(`❌ Proxy error: [${req.method}: ${req.url}] ${err}`);
            res.end();
          },
          proxyReq: (proxyReq, req, res) => {
            logger.log(`✅ Proxy request: [${req.method}: ${req.url}]`);
          },
          proxyRes: (proxyRes, req, res) => {
            logger.log(`✅ Proxy response: [${req.method}: ${req.url}]`);
          },
        },
      }),
    );
  });

  const port = process.env.PORT || 3000;
  await app.listen(port);
  logger.log(`🚀 Api Gateway is running on: http://localhost:${port}`);
  logger.log(
    `📚 Auth Service Swagger docs available at: http://localhost:${port}/api/auth/docs`,
  );
  logger.log(
    `📚 Expense Service Swagger docs available at: http://localhost:${port}/api/expense/docs`,
  );
  logger.log(
    `📚 Attendance Service Swagger docs available at: http://localhost:${port}/api/attendance/docs`,
  );
}

bootstrap();
