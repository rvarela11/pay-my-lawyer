import { z } from 'zod';
import { SETUP_FIELDS } from '@/pages/CreateAccountSetup/fields.ts';
import {
  ADDRESS_LINE_2_RULE,
  CITY_RULE,
  DATE_OF_BIRTH_RULE,
  FIRST_NAME_RULE,
  HOME_ADDRESS_RULE,
  JOB_TITLE_RULE,
  LAST_NAME_RULE,
  OPTIONAL_BAR_NUMBER_RULE,
  OWNERSHIP_RULE,
  SSN_RULE,
  STATE_RULE,
  ZIP_RULE,
} from '@/pages/CreateAccountSetup/rules.ts';
import { OWNER_FIELDS } from './fields.ts';

// One beneficial owner other than the applicant. The dialog builds it with `remaining` (the %
// nobody else owns), so an owner can't push the total over 100%.
export const ownerSchema = (remaining: number) =>
  z.object({
    [OWNER_FIELDS.barNumber]: OPTIONAL_BAR_NUMBER_RULE,
    [OWNER_FIELDS.dateOfBirth]: DATE_OF_BIRTH_RULE,
    [OWNER_FIELDS.firstName]: FIRST_NAME_RULE,
    [OWNER_FIELDS.homeAddress1]: HOME_ADDRESS_RULE,
    [OWNER_FIELDS.homeAddress2]: ADDRESS_LINE_2_RULE,
    [OWNER_FIELDS.homeCity]: CITY_RULE,
    [OWNER_FIELDS.homeState]: STATE_RULE,
    [OWNER_FIELDS.homeZip]: ZIP_RULE,
    [OWNER_FIELDS.id]: z.string(),
    [OWNER_FIELDS.jobTitle]: JOB_TITLE_RULE,
    [OWNER_FIELDS.lastName]: LAST_NAME_RULE,
    [OWNER_FIELDS.ownership]: OWNERSHIP_RULE.refine(
      (value) => Number(value) <= remaining,
      "Total ownership can't be over 100%",
    ),
    [OWNER_FIELDS.ssn]: SSN_RULE,
  });

// The form holds the input: an empty date is null and an unchosen state is ''.
export type Owner = z.input<ReturnType<typeof ownerSchema>>;

export const OWNER_DEFAULTS = {
  [OWNER_FIELDS.barNumber]: '',
  [OWNER_FIELDS.dateOfBirth]: null,
  [OWNER_FIELDS.firstName]: '',
  [OWNER_FIELDS.homeAddress1]: '',
  [OWNER_FIELDS.homeAddress2]: '',
  [OWNER_FIELDS.homeCity]: '',
  [OWNER_FIELDS.homeState]: '',
  [OWNER_FIELDS.homeZip]: '',
  [OWNER_FIELDS.id]: '',
  [OWNER_FIELDS.jobTitle]: '',
  [OWNER_FIELDS.lastName]: '',
  [OWNER_FIELDS.ownership]: '',
  [OWNER_FIELDS.ssn]: '',
} satisfies Owner;

// Every owner other than the applicant.
export const OWNERS_RULE = z.array(ownerSchema(100));

// Checked on Next: the applicant's own % (a sibling field in the setup form) plus the owners'
// can't go over 100, for example after the applicant raises their % in About you.
export const checkOwnersTotal = (
  values: { ownership: string; owners: Owner[] },
  ctx: z.RefinementCtx,
) => {
  const total = values.owners.reduce(
    (sum, owner) => sum + Number(owner.ownership),
    Number(values.ownership),
  );

  if (total > 100) {
    ctx.addIssue({
      code: 'custom',
      message: `Total ownership is ${total}%. It can't be over 100%.`,
      path: [SETUP_FIELDS.owners],
    });
  }
};
