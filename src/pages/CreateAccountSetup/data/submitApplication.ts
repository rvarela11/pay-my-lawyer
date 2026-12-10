import type {
  FormProviderId,
  ProviderFormValues,
} from '../screens/providers/schemas.ts';
import responses from './responses.json';

// Where the application was started: the public site, or a lawyer's portal finishing payment setup (#27).
export const ORIGINS = {
  landing: 'landing',
  subdomain: 'subdomain',
} as const;

export type Origin = (typeof ORIGINS)[keyof typeof ORIGINS];

export type ApplicationRequest = {
  answers: ProviderFormValues;
  origin: Origin;
  provider: FormProviderId;
};

export type ApplicationResponse = { body: string; status: number };

export const DELAY_MS = 800;

// A stand-in for the backend until it's connected (#43). An About you email of error@example.com
// returns the server error, so the failure can be tried by hand.
export const submitApplication = async (
  request: ApplicationRequest,
): Promise<ApplicationResponse> => {
  await new Promise((resolve) => setTimeout(resolve, DELAY_MS));

  return request.answers.email.toLowerCase() === 'error@example.com'
    ? responses.serverError
    : responses.success;
};
