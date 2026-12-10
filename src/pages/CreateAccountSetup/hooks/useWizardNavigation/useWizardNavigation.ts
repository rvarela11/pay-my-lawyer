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
  canReturnToReview,
  getNextScreen,
  getScreensBeforeReview,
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

  const order = provider ? getScreenOrder(provider) : [];
  const reviewIndex = order.indexOf(SCREEN_IDS.review);
  // Once the application is sent, its answers can't change: every screen up to and including Review,
  // and the provider choice, is closed (opening one redirects to the furthest screen).
  const isLocked = (id: ScreenId) =>
    submitted &&
    (id === SCREEN_IDS.provider || order.indexOf(id) <= reviewIndex);
  const isReachable =
    screen !== null &&
    !isLocked(screen) &&
    (screen === SCREEN_IDS.provider ||
      (order.includes(screen) &&
        order.indexOf(screen) <= order.indexOf(furthest)));
  const previous =
    screen === null || screen === SCREEN_IDS.provider
      ? null
      : (order[order.indexOf(screen) - 1] ?? SCREEN_IDS.provider);
  const canGoBack = previous !== null && !isLocked(previous);
  const returnsToReview = canReturnToReview(provider, screen, furthest);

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

  // afterSubmit: the application was just sent, so the lock starts as the next screen opens.
  const goForward = async (current: ScreenId, afterSubmit = false) => {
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

    if (afterSubmit) {
      markSubmitted();
    }

    saveProgress({ furthest: nextFurthest, provider: nextProvider });
    await navigate(SCREENS[next].path);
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
      if (isSubmitting || !hasProviderForm(provider)) {
        return;
      }

      const sent = await submit({
        // Through the schema, so the answers are typed and sent the way they were checked (trimmed).
        answers: PROVIDER_SCHEMAS[provider].cast(
          forms.getForm(screen, provider).getValues(),
        ),
        origin: ORIGINS.landing,
        provider,
      });

      if (sent) {
        await goForward(screen, true);
      }

      return;
    }

    await (returnsToReview ? goBackToReview(screen) : goForward(screen));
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
