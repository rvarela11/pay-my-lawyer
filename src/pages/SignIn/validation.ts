import { z } from 'zod';
import { FIELDS } from './fields.ts';

export const signInSchema = z.object({
  [FIELDS.email]: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .pipe(z.email('Enter a valid email')),
  [FIELDS.password]: z.string().min(1, 'Password is required'),
});

export type SignInValues = z.infer<typeof signInSchema>;

export const SIGN_IN_DEFAULTS = {
  [FIELDS.email]: '',
  [FIELDS.password]: '',
} satisfies SignInValues;
