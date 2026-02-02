import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { env } from 'prisma/config';
import { Pool } from 'pg';
import { PrismaClient } from './generated/prisma/client';

@Injectable()
export class ExpensePrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(ExpensePrismaService.name);

  constructor() {
    const pool = new Pool({ connectionString: env('DATABASE_EXPENSE_URL') });
    const adapter = new PrismaPg(pool);

    super({
      adapter,
      log: ['query', 'info', 'warn', 'error'],
      errorFormat: 'pretty',
    });
  }

  async onModuleInit() {
    await this.$connect();
    this.logger.log('✅ Database connected');
  }

  async onModuleDestroy() {
    await this.$disconnect();
    this.logger.warn('❌ Database disconnected');
  }
}
