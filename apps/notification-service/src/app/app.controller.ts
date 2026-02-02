import { Controller } from '@nestjs/common';
import { AppService } from './app.service';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @MessagePattern('auth.user.registered')
  async handleUserRegistered(@Payload() data: any) {
    console.log('User registered:', data);
  }
}
