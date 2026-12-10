import { useFieldArray, useFormContext, useWatch } from 'react-hook-form';
import { useNavigate } from 'react-router';
import type { Owner } from '@/pages/CreateAccountSetup/components/owners/OwnerDialog/validation.ts';
import { OwnersList } from '@/pages/CreateAccountSetup/components/owners/OwnersList/OwnersList.tsx';
import { SETUP_FIELDS } from '@/pages/CreateAccountSetup/fields.ts';
import type { SetupValues } from '@/pages/CreateAccountSetup/validation.ts';
import { PATHS } from '@/routes/paths.ts';

// Beneficial owners: the setup form's owners, shown and edited by the shared OwnersList.
export const OwnersScreen = () => {
  const navigate = useNavigate();
  const {
    control,
    formState: { errors },
    getValues,
  } = useFormContext<SetupValues>();
  const { append, remove, update } = useFieldArray({
    control,
    keyName: 'key',
    name: SETUP_FIELDS.owners,
  });
  // Watched, not read with getValues: right after an add or remove, getValues still returns the
  // old list for one render, so the removed row would linger and steal focus.
  const owners = useWatch({ control, name: SETUP_FIELDS.owners });

  const totalError =
    errors[SETUP_FIELDS.owners]?.message ??
    errors[SETUP_FIELDS.owners]?.root?.message;

  const handleEditApplicant = () => {
    void navigate(PATHS.setupAbout);
  };

  const handleRemove = (id: string) => {
    remove(owners.findIndex((owner) => owner.id === id));
  };

  const handleSave = (owner: Owner) => {
    const index = owners.findIndex(({ id }) => id === owner.id);

    if (index === -1) {
      append(owner);
    } else {
      update(index, owner);
    }
  };

  return (
    <OwnersList
      applicant={getValues()}
      onEditApplicant={handleEditApplicant}
      onRemove={handleRemove}
      onSave={handleSave}
      owners={owners}
      totalError={totalError}
    />
  );
};
