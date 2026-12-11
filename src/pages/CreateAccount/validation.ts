import { z } from 'zod';
import { FIELDS } from './fields.ts';

export const PASSWORD_MIN_LENGTH = 8;

export const createAccountSchema = z.object({
  [FIELDS.email]: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .pipe(z.email('Enter a valid email')),
  [FIELDS.password]: z
    .string()
    .min(1, 'Password is required')
    .min(PASSWORD_MIN_LENGTH, `Use at least ${PASSWORD_MIN_LENGTH} characters`),
});

export type CreateAccountValues = z.infer<typeof createAccountSchema>;

export const CREATE_ACCOUNT_DEFAULTS = {
  [FIELDS.email]: '',
  [FIELDS.password]: '',
} satisfies CreateAccountValues;
