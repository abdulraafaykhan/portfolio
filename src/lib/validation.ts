import { z } from 'zod';

export const contactSchema = z.object({
  'first-name': z
    .string()
    .min(2, 'First name must be at least 2 characters.')
    .max(32, 'First name must be at most 32 characters.')
    .regex(/^[a-zA-Z\s]+$/, 'First name can only contain letters.'),
  'last-name': z
    .string()
    .min(2, 'Last name must be at least 2 characters.')
    .max(32, 'Last name must be at most 32 characters.')
    .regex(/^[a-zA-Z\s]+$/, 'Last name can only contain letters.'),
  email: z
    .string()
    .min(5, 'Email is required.')
    .max(64, 'Email must be at most 64 characters.')
    .regex(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      'Enter a valid email address.'
    ),
  message: z
    .string()
    .min(16, 'Message must be at least 16 characters.')
    .max(500, 'Message must be at most 500 characters.')
    .refine((value) => !/https?:\/\/|www\./i.test(value), {
      message: 'Message must not contain URLs.',
    }),
});

export type ContactSchema = z.infer<typeof contactSchema>;
