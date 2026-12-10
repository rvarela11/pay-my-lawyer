import { Stack, Typography } from '@mui/material';
import { DateOfBirthField } from '@/pages/CreateAccountSetup/components/form/DateOfBirthField/DateOfBirthField.tsx';
import {
  FormGrid,
  FormGridFullRow,
} from '@/pages/CreateAccountSetup/components/form/FormGrid/FormGrid.tsx';
import { FormTextField } from '@/pages/CreateAccountSetup/components/form/FormTextField/FormTextField.tsx';
import { OwnershipField } from '@/pages/CreateAccountSetup/components/form/OwnershipField/OwnershipField.tsx';
import { SsnField } from '@/pages/CreateAccountSetup/components/form/SsnField/SsnField.tsx';
import { StateSelect } from '@/pages/CreateAccountSetup/components/form/StateSelect/StateSelect.tsx';
import { SETUP_FIELDS } from '@/pages/CreateAccountSetup/fields.ts';

export const AboutScreen = () => (
  <Stack spacing={3} useFlexGap>
    <Typography component='p'>We use this to verify your identity.</Typography>
    <FormGrid>
      <FormGridFullRow>
        <FormTextField
          autoComplete='email'
          label='Email'
          name={SETUP_FIELDS.email}
          type='email'
        />
      </FormGridFullRow>
      <FormTextField
        autoComplete='given-name'
        label='First name'
        name={SETUP_FIELDS.firstName}
      />
      <FormTextField
        autoComplete='family-name'
        label='Last name'
        name={SETUP_FIELDS.lastName}
      />
      <FormTextField
        autoComplete='organization-title'
        label='Job title'
        name={SETUP_FIELDS.jobTitle}
      />
      <FormTextField
        autoComplete='off'
        label='Bar Card number'
        name={SETUP_FIELDS.barNumber}
      />
      <OwnershipField name={SETUP_FIELDS.ownership} />
      <DateOfBirthField name={SETUP_FIELDS.dateOfBirth} />
      <SsnField name={SETUP_FIELDS.ssn} />
      <FormGridFullRow>
        <FormTextField
          autoComplete='address-line1'
          label='Home address'
          name={SETUP_FIELDS.homeAddress1}
        />
      </FormGridFullRow>
      <FormTextField
        autoComplete='address-line2'
        label='Address 2 (optional)'
        name={SETUP_FIELDS.homeAddress2}
      />
      <FormTextField
        autoComplete='address-level2'
        label='City'
        name={SETUP_FIELDS.homeCity}
      />
      <StateSelect
        autoComplete='address-level1'
        label='State'
        name={SETUP_FIELDS.homeState}
      />
      <FormTextField
        autoComplete='postal-code'
        label='ZIP code'
        name={SETUP_FIELDS.homeZip}
        slotProps={{ htmlInput: { inputMode: 'numeric' } }}
      />
    </FormGrid>
  </Stack>
);
