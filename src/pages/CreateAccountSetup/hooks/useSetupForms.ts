import { zodResolver } from '@hookform/resolvers/zod';
import {
  type DefaultValues,
  type FieldValues,
  useForm,
  type UseFormProps,
  type UseFormReturn,
} from 'react-hook-form';
import type { z } from 'zod';
import { SCREEN_IDS, type ScreenId } from '../ids.ts';
import {
  PROVIDER_DEFAULTS,
  type ProviderValues,
  providerSchema,
  SETUP_DEFAULTS,
  type SetupValues,
  setupSchema,
} from '../validation.ts';

const FORM_OPTIONS = { mode: 'onTouched', reValidateMode: 'onChange' } as const;

const formOptions = <Values extends FieldValues>(
  schema: z.ZodType<Values, Values>,
  defaultValues: DefaultValues<Values>,
): UseFormProps<Values> => ({
  ...FORM_OPTIONS,
  defaultValues,
  resolver: zodResolver(schema),
});

// One form for the provider choice and one for the answers every payment path shares. They live in
// the layout, so answers survive moving between screens.
export const useSetupForms = () => {
  const providerForm = useForm<ProviderValues>(
    formOptions(providerSchema, PROVIDER_DEFAULTS),
  );
  const setupForm = useForm<SetupValues>(
    formOptions(setupSchema, SETUP_DEFAULTS),
  );

  // The provider screen uses the choice form; every later screen uses the setup form.
  const getForm = (screen: ScreenId | null): UseFormReturn<FieldValues> =>
    // UseFormReturn is invariant in its values type, so a typed form can't be returned as the
    // FieldValues form the layout and Next share without widening it.
    (screen === SCREEN_IDS.provider
      ? providerForm
      : setupForm) as unknown as UseFormReturn<FieldValues>;

  return { getForm, providerForm };
};
