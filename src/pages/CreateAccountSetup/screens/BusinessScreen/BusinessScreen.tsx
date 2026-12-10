import { BusinessTypeSelect } from '@/pages/CreateAccountSetup/components/form/BusinessTypeSelect/BusinessTypeSelect.tsx';
import { EinField } from '@/pages/CreateAccountSetup/components/form/EinField/EinField.tsx';
import {
  FormGrid,
  FormGridFullRow,
} from '@/pages/CreateAccountSetup/components/form/FormGrid/FormGrid.tsx';
import { FormTextField } from '@/pages/CreateAccountSetup/components/form/FormTextField/FormTextField.tsx';
import { PhoneField } from '@/pages/CreateAccountSetup/components/form/PhoneField/PhoneField.tsx';
import { StateSelect } from '@/pages/CreateAccountSetup/components/form/StateSelect/StateSelect.tsx';
import { SETUP_FIELDS } from '@/pages/CreateAccountSetup/fields.ts';

export const BusinessScreen = () => (
  <FormGrid>
    <BusinessTypeSelect name={SETUP_FIELDS.businessType} />
    <FormTextField
      autoComplete='organization'
      label='Legal business name'
      name={SETUP_FIELDS.legalBusinessName}
    />
    <FormTextField
      label='Doing business as (optional)'
      name={SETUP_FIELDS.dba}
    />
    <EinField name={SETUP_FIELDS.ein} />
    <FormGridFullRow>
      <FormTextField
        autoComplete='address-line1'
        label='Address'
        name={SETUP_FIELDS.address1}
      />
    </FormGridFullRow>
    <FormTextField
      autoComplete='address-line2'
      label='Address 2 (optional)'
      name={SETUP_FIELDS.address2}
    />
    <FormTextField
      autoComplete='address-level2'
      label='City'
      name={SETUP_FIELDS.city}
    />
    <StateSelect
      autoComplete='address-level1'
      label='State'
      name={SETUP_FIELDS.state}
    />
    <FormTextField
      autoComplete='postal-code'
      label='ZIP code'
      name={SETUP_FIELDS.zip}
      slotProps={{ htmlInput: { inputMode: 'numeric' } }}
    />
    <PhoneField label='Phone' name={SETUP_FIELDS.phone} />
    <FormTextField
      autoComplete='url'
      label='Website (optional)'
      name={SETUP_FIELDS.website}
    />
  </FormGrid>
);
