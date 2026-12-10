import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ORIGINS } from '@/pages/CreateAccountSetup/data/submitApplication.ts';
import { FIELDS } from '@/pages/CreateAccountSetup/fields.ts';
import { SCREEN_IDS, type ScreenId } from '@/pages/CreateAccountSetup/ids.ts';
import {
  hasProviderForm,
  PROVIDER_SCHEMAS,
} from '@/pages/CreateAccountSetup/screens/providers/schemas.ts';
import {
  getScreenOrder,
  isProvider,
  SCREENS,
} from '@/pages/CreateAccountSetup/steps.ts';
import type { useSetupForms } from '../useSetupForms.ts';
import type { useSetupProgress } from '../useSetupProgress.ts';
import { useSubmitApplication } from '../useSubmitApplication.ts';
import { checkScreen, refreshErrors } from './screenChecks.ts';
import {
  getNextScreen,
  getScreensBeforeReview,
  getScreenState,
} from './screenOrder.ts';

type Options = {
  forms: ReturnType<typeof useSetupForms>;
  progress: ReturnType<typeof useSetupProgress>;
  screen: ScreenId | null;
};

// Moving through the wizard: which screens are reachable, Next (or Back to review, or Submit application on
// Review), Back and the start-over dialog.
export const useWizardNavigation = ({ forms, progress, screen }: Options) => {
  const navigate = useNavigate();
  const [isStartOverOpen, setIsStartOverOpen] = useState(false);
  const { isSubmitting, submit, submitError } = useSubmitApplication();
  const {
    clearProgress,
    furthest,
    markSubmitted,
    provider,
    saveProgress,
    submitted,
  } = progress;

  const { canGoBack, isReachable, previous, returnsToReview } = getScreenState({
    furthest,
    provider,
    screen,
    submitted,
  });

  // An edit can break a later screen (raising your share can push the owners' total over 100%), so
  // check every screen up to Review and open the first that now fails.
  const goBackToReview = async (current: ScreenId) => {
    if (!provider) {
      return;
    }

    const form = forms.getForm(current, provider);

    for (const id of getScreensBeforeReview(provider, current)) {
      if (!(await checkScreen(form, id, { focus: false }))) {
        await navigate(SCREENS[id].path);
        return;
      }
    }

    await navigate(SCREENS.review.path);
  };

  // submitted: the application was just sent, so the lock starts as the next screen opens (any earlier
  // and Review would close while it's still showing).
  const goForward = async (
    current: ScreenId,
    { submitted: justSubmitted = false } = {},
  ) => {
    let nextProvider = provider;
    let nextFurthest = furthest;

    if (current === SCREEN_IDS.provider) {
      const chosen = forms.providerForm.getValues(FIELDS.provider);

      if (!isProvider(chosen)) {
        return;
      }

      if (chosen !== provider) {
        nextProvider = chosen;
        nextFurthest = getScreenOrder(chosen)[0];
      }
    }

    if (!nextProvider) {
      return;
    }

    const next = getNextScreen(nextProvider, current);

    if (!next) {
      return;
    }

    const nextOrder = getScreenOrder(nextProvider);

    if (nextOrder.indexOf(next) > nextOrder.indexOf(nextFurthest)) {
      nextFurthest = next;
    }

    await refreshErrors(forms.getForm(next, nextProvider), next);

    if (justSubmitted) {
      markSubmitted();
    }

    saveProgress({ furthest: nextFurthest, provider: nextProvider });
    await navigate(SCREENS[next].path);
  };

  // Review's Next: send the answers, then move on and lock them.
  const submitApplication = async (current: ScreenId) => {
    if (isSubmitting || !hasProviderForm(provider)) {
      return;
    }

    const sent = await submit({
      // Through the schema, so the answers are typed and sent the way they were checked (trimmed).
      answers: PROVIDER_SCHEMAS[provider].cast(
        forms.getForm(current, provider).getValues(),
      ),
      origin: ORIGINS.landing,
      provider,
    });

    if (sent) {
      await goForward(current, { submitted: true });
    }
  };

  const goNext = async () => {
    if (
      !screen ||
      !(await checkScreen(forms.getForm(screen, provider), screen, {
        focus: true,
      }))
    ) {
      return;
    }

    if (screen === SCREEN_IDS.review) {
      await submitApplication(screen);
    } else if (returnsToReview) {
      await goBackToReview(screen);
    } else {
      await goForward(screen);
    }
  };

  const goBack = () => {
    if (!canGoBack || !previous || !provider) {
      return;
    }

    if (previous === SCREEN_IDS.provider && forms.hasAnswers(provider)) {
      setIsStartOverOpen(true);
      return;
    }

    void navigate(SCREENS[previous].path);
  };

  const handleStartOverCancel = () => {
    setIsStartOverOpen(false);
  };

  const handleStartOver = () => {
    forms.resetAll();
    clearProgress();
    setIsStartOverOpen(false);
    void navigate(SCREENS.provider.path);
  };

  return {
    canGoBack,
    goBack,
    goNext,
    handleStartOver,
    handleStartOverCancel,
    isReachable,
    isStartOverOpen,
    isSubmitting,
    returnsToReview,
    submitError,
  };
};
