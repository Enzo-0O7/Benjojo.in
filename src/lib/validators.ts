import { z } from 'zod';

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must contain at least 2 characters.')
    .max(100, 'Name must be at most 100 characters.'),
  email: z
    .string()
    .email('Please provide a valid email address.')
    .max(100, 'Email must be at most 100 characters.'),
  message: z
    .string()
    .min(10, 'Message must contain at least 10 characters.')
    .max(5000, 'Message must be at most 5000 characters.')
});

export const loginSchema = z.object({
  email: z.string().email('Please provide a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.')
});
