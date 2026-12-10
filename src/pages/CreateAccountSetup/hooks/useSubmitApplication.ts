import { useState } from 'react';
import { useLocation } from 'react-router';
import {
  type ApplicationRequest,
  submitApplication,
} from '@/pages/CreateAccountSetup/data/submitApplication.ts';

const SERVER_ERROR_MESSAGE =
  'We could not submit your application. Try again later.';

// Sending the application from Review: whether it's on its way, and the error if it failed.
export const useSubmitApplication = () => {
  const { key } = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  // The error belongs to the visit to Review it happened on: after Edit or Start over and back, it's gone.
  const [failedOn, setFailedOn] = useState<string | null>(null);

  // True when the application was accepted.
  const submit = async (request: ApplicationRequest): Promise<boolean> => {
    setIsSubmitting(true);
    setFailedOn(null);

    try {
      const { status } = await submitApplication(request);

      if (status !== 200) {
        setFailedOn(key);
      }

      return status === 200;
    } catch {
      setFailedOn(key);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    isSubmitting,
    submit,
    submitError: failedOn === key ? SERVER_ERROR_MESSAGE : null,
  };
};
