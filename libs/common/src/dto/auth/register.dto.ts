import { createZodDto } from 'nestjs-zod';
import { RegisterSchema } from '../../schemas/auth';

export class RegisterDto extends createZodDto(RegisterSchema) {}
