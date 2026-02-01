import { createZodDto } from 'nestjs-zod';
import { LoginSchema } from '../../schemas/auth';

export class LoginDto extends createZodDto(LoginSchema) {}
