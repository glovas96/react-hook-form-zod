import { z } from 'zod';

export const profileSchema = z.object({
  name: z.string().min(2, 'минимум 2 символа'),
  email: z.string().email('нужен email'),
  age: z.coerce.number().int().min(16, 'от 16'),
});