import { useState } from 'react';
import { useNavigate } from 'react-router';
import { FIELDS } from '@/pages/CreateAccountSetup/fields.ts';
import { SCREEN_IDS, type ScreenId } from '@/pages/CreateAccountSetup/ids.ts';
import {
  getScreenOrder,
  isProvider,
  SCREENS,
} from '@/pages/CreateAccountSetup/steps.ts';
import type { useSetupForms } from '../useSetupForms.ts';
import type { useSetupProgress } from '../useSetupProgress.ts';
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

// Moving through the wizard: which screens are reachable, Next (or Back to review), Back and the start-over dialog.
export const useWizardNavigation = ({ forms, progress, screen }: Options) => {
  const navigate = useNavigate();
  const [isStartOverOpen, setIsStartOverOpen] = useState(false);
  const { clearProgress, furthest, provider, saveProgress } = progress;

  const order = provider ? getScreenOrder(provider) : [];
  const isReachable =
    screen === SCREEN_IDS.provider ||
    (screen !== null &&
      order.includes(screen) &&
      order.indexOf(screen) <= order.indexOf(furthest));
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

  const goForward = async (current: ScreenId) => {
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

    await (returnsToReview ? goBackToReview(screen) : goForward(screen));
  };

  const goBack = () => {
    if (!screen || screen === SCREEN_IDS.provider || !provider) {
      return;
    }

    const index = order.indexOf(screen);
    const previous = index > 0 ? order[index - 1] : SCREEN_IDS.provider;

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
    goBack,
    goNext,
    handleStartOver,
    handleStartOverCancel,
    isReachable,
    isStartOverOpen,
    returnsToReview,
  };
};
