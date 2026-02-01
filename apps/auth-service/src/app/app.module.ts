import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthPrismaModule } from '@atomicflow/database';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    AuthModule,
    AuthPrismaModule,
  ],
})
export class AppModule {}
