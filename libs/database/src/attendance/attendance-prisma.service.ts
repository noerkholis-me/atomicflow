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
export class AttendancePrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(AttendancePrismaService.name);

  constructor() {
    const pool = new Pool({ connectionString: env('DATABASE_ATTENDANCE_URL') });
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
