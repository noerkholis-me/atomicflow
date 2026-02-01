import { Module, Global } from '@nestjs/common';
import { ExpensePrismaService } from './expense-prisma.service';

@Global()
@Module({
  providers: [ExpensePrismaService],
  exports: [ExpensePrismaService],
})
export class ExpensePrismaModule {}
