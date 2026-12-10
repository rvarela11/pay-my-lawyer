import type { Owner } from '@/pages/CreateAccountSetup/components/owners/OwnerDialog/validation.ts';
import { fullName } from '@/pages/CreateAccountSetup/components/owners/OwnersList/toOwnerRows.ts';
import { formatAddress, formatDate } from '../formatReview.ts';
import { MaskedNumber } from '../MaskedNumber/MaskedNumber.tsx';
import { ReviewDetail } from '../ReviewDetail/ReviewDetail.tsx';
import { ReviewDetails } from '../ReviewDetails/ReviewDetails.tsx';

// The details the applicant (About you) and each owner share.
type Person = Pick<
  Owner,
  | 'barNumber'
  | 'dateOfBirth'
  | 'firstName'
  | 'homeAddress1'
  | 'homeAddress2'
  | 'homeCity'
  | 'homeState'
  | 'homeZip'
  | 'jobTitle'
  | 'lastName'
  | 'ownership'
  | 'ssn'
>;

type Props = {
  // Only the applicant has an email.
  email?: string;
  person: Person;
};

// One person's answers, in the order About you asks them; an owner's empty Bar Card number is left out.
export const ReviewPerson = ({ email, person }: Props) => {
  const barNumber = person.barNumber.trim();

  return (
    <ReviewDetails>
      <ReviewDetail label='Name'>
        {fullName(person.firstName.trim(), person.lastName.trim())}
      </ReviewDetail>
      {email && <ReviewDetail label='Email'>{email}</ReviewDetail>}
      <ReviewDetail label='Job title'>{person.jobTitle}</ReviewDetail>
      {barNumber && (
        <ReviewDetail label='Bar Card number'>{barNumber}</ReviewDetail>
      )}
      <ReviewDetail label='Ownership'>{`${Number(person.ownership)}%`}</ReviewDetail>
      <ReviewDetail label='Date of birth'>
        {formatDate(person.dateOfBirth)}
      </ReviewDetail>
      <ReviewDetail label='SSN'>
        <MaskedNumber mask='•••-••-' value={person.ssn} />
      </ReviewDetail>
      <ReviewDetail label='Home address'>
        {formatAddress({
          city: person.homeCity,
          line1: person.homeAddress1,
          line2: person.homeAddress2,
          state: person.homeState,
          zip: person.homeZip,
        })}
      </ReviewDetail>
    </ReviewDetails>
  );
};
