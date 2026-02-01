import { z } from 'zod';

export const RegisterSchema = z.object({
  name: z.string().describe('John Doe'),
  email: z.email().describe('admin@dompet.com'),
  password: z.string().describe('admin123'),
});

export type RegisterInput = z.infer<typeof RegisterSchema>;
