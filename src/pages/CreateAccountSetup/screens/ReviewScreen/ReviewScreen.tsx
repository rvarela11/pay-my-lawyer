import { Alert, Stack, Typography } from '@mui/material';
import { useEffect, useRef } from 'react';
import { useFormContext } from 'react-hook-form';
import { toOwnerRows } from '@/pages/CreateAccountSetup/components/owners/OwnersList/toOwnerRows.ts';
import { useSetupContext } from '@/pages/CreateAccountSetup/hooks/useSetupContext.ts';
import {
  PROVIDER_IDS,
  SCREEN_IDS,
  type ScreenId,
} from '@/pages/CreateAccountSetup/ids.ts';
import { SCREENS } from '@/pages/CreateAccountSetup/steps.ts';
import {
  type FormProviderId,
  hasProviderForm,
  type ProviderFormValues,
} from '../providers/schemas.ts';
import { formatAddress } from './formatReview.ts';
import { MaskedNumber } from './MaskedNumber/MaskedNumber.tsx';
import { OwnershipSplit } from './OwnershipSplit/OwnershipSplit.tsx';
import { ReviewDetail } from './ReviewDetail/ReviewDetail.tsx';
import { ReviewDetails } from './ReviewDetails/ReviewDetails.tsx';
import { ReviewPerson } from './ReviewPerson/ReviewPerson.tsx';
import styles from './ReviewScreen.module.css';
import { ReviewSection } from './ReviewSection/ReviewSection.tsx';

// The screen each Review card's Edit opens, per provider.
const EDIT_SCREENS = {
  [PROVIDER_IDS.dwolla]: {
    about: SCREEN_IDS.dwollaAbout,
    business: SCREEN_IDS.dwollaBusiness,
    owners: SCREEN_IDS.dwollaOwners,
  },
  [PROVIDER_IDS.usio]: {
    about: SCREEN_IDS.usioAbout,
    business: SCREEN_IDS.usioBusiness,
    owners: SCREEN_IDS.usioOwners,
  },
} satisfies Record<
  FormProviderId,
  Record<'about' | 'business' | 'owners', ScreenId>
>;

// Every answer from the chosen provider's form, read-only, one card per screen.
// Usio and Dwolla ask the same fields, so one screen serves both. Empty optional fields are left out.
export const ReviewScreen = () => {
  const { getValues } = useFormContext<ProviderFormValues>();
  const { isSubmitting, provider, submitError } = useSetupContext();
  const alertRef = useRef<HTMLDivElement>(null);
  const values = getValues();
  const screens = hasProviderForm(provider) ? EDIT_SCREENS[provider] : null;

  // The loading button is disabled while sending, which drops focus to <body>. After a failed submit,
  // move focus to the alert so keyboard and screen reader users hear it (WCAG 2.4.3). An effect, because
  // the alert only renders once the error is set.
  useEffect(() => {
    if (submitError) {
      alertRef.current?.focus();
    }
  }, [submitError]);

  // Review is only reachable after a provider with a form is chosen.
  if (!screens) {
    return null;
  }

  return (
    <Stack spacing={4} useFlexGap>
      <Stack spacing={2} useFlexGap>
        <ReviewSection
          disabled={isSubmitting}
          editTo={SCREENS[screens.business].path}
          title='Business details'
        >
          <ReviewDetails>
            <ReviewDetail label='Business type'>
              {values.businessType}
            </ReviewDetail>
            <ReviewDetail label='Legal business name'>
              {values.legalBusinessName}
            </ReviewDetail>
            {values.dba && (
              <ReviewDetail label='Doing business as'>
                {values.dba}
              </ReviewDetail>
            )}
            <ReviewDetail label='EIN'>
              <MaskedNumber mask='••-•••' value={values.ein} />
            </ReviewDetail>
            <ReviewDetail label='Address'>
              {formatAddress({
                city: values.city,
                line1: values.address1,
                line2: values.address2,
                state: values.state,
                zip: values.zip,
              })}
            </ReviewDetail>
            <ReviewDetail label='Phone'>{values.phone}</ReviewDetail>
            {values.website && (
              <ReviewDetail label='Website'>{values.website}</ReviewDetail>
            )}
          </ReviewDetails>
        </ReviewSection>
        <ReviewSection
          disabled={isSubmitting}
          editTo={SCREENS[screens.about].path}
          title='About you'
        >
          <ReviewPerson email={values.email} person={values} />
        </ReviewSection>
        <ReviewSection
          disabled={isSubmitting}
          editTo={SCREENS[screens.owners].path}
          title='Beneficial owners'
        >
          <Stack spacing={3} useFlexGap>
            {values.owners.length > 0 && (
              <Stack
                className={styles.owners}
                component='ul'
                role='list'
                spacing={3}
                useFlexGap
              >
                {values.owners.map((owner) => (
                  <li key={owner.id} className={styles.owner}>
                    <ReviewPerson person={owner} />
                  </li>
                ))}
              </Stack>
            )}
            <OwnershipSplit rows={toOwnerRows(values, values.owners)} />
          </Stack>
        </ReviewSection>
      </Stack>
      <Stack spacing={2} useFlexGap>
        {submitError && (
          <Alert ref={alertRef} severity='error' tabIndex={-1}>
            {submitError}
          </Alert>
        )}
        <Typography className={styles.statement} component='p' variant='body2'>
          By submitting, you confirm these answers are correct.
        </Typography>
      </Stack>
    </Stack>
  );
};
