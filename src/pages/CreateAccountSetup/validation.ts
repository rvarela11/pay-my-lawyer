import { type InferType, object, string } from 'yup';
import { OWNERS_RULE } from './components/owners/OwnerDialog/validation.ts';
import { FIELDS, SETUP_FIELDS } from './fields.ts';
import { PROVIDER_IDS } from './ids.ts';
import {
  ADDRESS_LINE_2_RULE,
  BAR_NUMBER_RULE,
  BUSINESS_ADDRESS_RULE,
  BUSINESS_TYPE_RULE,
  CITY_RULE,
  DATE_OF_BIRTH_RULE,
  DBA_RULE,
  EIN_RULE,
  EMAIL_RULE,
  FIRST_NAME_RULE,
  HOME_ADDRESS_RULE,
  JOB_TITLE_RULE,
  LAST_NAME_RULE,
  LEGAL_BUSINESS_NAME_RULE,
  OWNERSHIP_RULE,
  PHONE_RULE,
  SSN_RULE,
  STATE_RULE,
  WEBSITE_RULE,
  ZIP_RULE,
} from './screens/providers/rules.ts';

const PROVIDER_REQUIRED_MESSAGE = 'Choose how you want to get paid';

// The provider choice has its own small form.
export const providerSchema = object({
  [FIELDS.provider]: string()
    .default('')
    .required(PROVIDER_REQUIRED_MESSAGE)
    // '' is the unchosen default; required() still rejects it.
    .oneOf(['', ...Object.values(PROVIDER_IDS)], PROVIDER_REQUIRED_MESSAGE),
});

export type ProviderValues = InferType<typeof providerSchema>;

// The answers every payment path asks for (Business details, About you, Beneficial owners), in one form.
export const setupSchema = object({
  [SETUP_FIELDS.address1]: BUSINESS_ADDRESS_RULE,
  [SETUP_FIELDS.address2]: ADDRESS_LINE_2_RULE,
  [SETUP_FIELDS.barNumber]: BAR_NUMBER_RULE,
  [SETUP_FIELDS.businessType]: BUSINESS_TYPE_RULE,
  [SETUP_FIELDS.city]: CITY_RULE,
  [SETUP_FIELDS.dateOfBirth]: DATE_OF_BIRTH_RULE,
  [SETUP_FIELDS.dba]: DBA_RULE,
  [SETUP_FIELDS.ein]: EIN_RULE,
  [SETUP_FIELDS.email]: EMAIL_RULE,
  [SETUP_FIELDS.firstName]: FIRST_NAME_RULE,
  [SETUP_FIELDS.homeAddress1]: HOME_ADDRESS_RULE,
  [SETUP_FIELDS.homeAddress2]: ADDRESS_LINE_2_RULE,
  [SETUP_FIELDS.homeCity]: CITY_RULE,
  [SETUP_FIELDS.homeState]: STATE_RULE,
  [SETUP_FIELDS.homeZip]: ZIP_RULE,
  [SETUP_FIELDS.jobTitle]: JOB_TITLE_RULE,
  [SETUP_FIELDS.lastName]: LAST_NAME_RULE,
  [SETUP_FIELDS.legalBusinessName]: LEGAL_BUSINESS_NAME_RULE,
  [SETUP_FIELDS.owners]: OWNERS_RULE,
  [SETUP_FIELDS.ownership]: OWNERSHIP_RULE,
  [SETUP_FIELDS.phone]: PHONE_RULE,
  [SETUP_FIELDS.ssn]: SSN_RULE,
  [SETUP_FIELDS.state]: STATE_RULE,
  [SETUP_FIELDS.website]: WEBSITE_RULE,
  [SETUP_FIELDS.zip]: ZIP_RULE,
});

export type SetupValues = InferType<typeof setupSchema>;
