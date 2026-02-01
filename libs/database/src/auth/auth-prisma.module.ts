import { Module, Global } from '@nestjs/common';
import { AuthPrismaService } from './auth-prisma.service';

@Global()
@Module({
  providers: [AuthPrismaService],
  exports: [AuthPrismaService],
})
export class AuthPrismaModule {}
