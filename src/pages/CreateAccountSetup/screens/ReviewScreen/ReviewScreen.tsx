import { Stack } from '@mui/material';
import { useFormContext } from 'react-hook-form';
import { toOwnerRows } from '@/pages/CreateAccountSetup/components/owners/OwnersList/toOwnerRows.ts';
import type { ProviderFormValues } from '../providers/schemas.ts';
import { formatAddress } from './formatReview.ts';
import { MaskedNumber } from './MaskedNumber/MaskedNumber.tsx';
import { OwnershipSplit } from './OwnershipSplit/OwnershipSplit.tsx';
import { ReviewDetail } from './ReviewDetail/ReviewDetail.tsx';
import { ReviewDetails } from './ReviewDetails/ReviewDetails.tsx';
import { ReviewPerson } from './ReviewPerson/ReviewPerson.tsx';
import styles from './ReviewScreen.module.css';
import { ReviewSection } from './ReviewSection/ReviewSection.tsx';

// Every answer from the chosen provider's form, read-only, one card per screen.
// Usio and Dwolla ask the same fields, so one screen serves both. Empty optional fields are left out.
export const ReviewScreen = () => {
  const { getValues } = useFormContext<ProviderFormValues>();
  const values = getValues();
  // The form keeps answers as typed (Next only validates), so an optional field of only spaces
  // counts as empty.
  const dba = values.dba.trim();
  const website = values.website.trim();

  return (
    <Stack spacing={2} useFlexGap>
      <ReviewSection title='Business details'>
        <ReviewDetails>
          <ReviewDetail label='Business type'>
            {values.businessType}
          </ReviewDetail>
          <ReviewDetail label='Legal business name'>
            {values.legalBusinessName}
          </ReviewDetail>
          {dba && <ReviewDetail label='Doing business as'>{dba}</ReviewDetail>}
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
          {website && <ReviewDetail label='Website'>{website}</ReviewDetail>}
        </ReviewDetails>
      </ReviewSection>
      <ReviewSection title='About you'>
        <ReviewPerson email={values.email} person={values} />
      </ReviewSection>
      <ReviewSection title='Beneficial owners'>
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
      </ReviewSection>
    </Stack>
  );
};
