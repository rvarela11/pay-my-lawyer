import {
  type Provider,
  SCREEN_IDS,
  type ScreenId,
} from '@/pages/CreateAccountSetup/ids.ts';
import { getScreenOrder, SCREENS } from '@/pages/CreateAccountSetup/steps.ts';

type ScreenStateOptions = {
  furthest: ScreenId;
  provider: Provider | null;
  screen: ScreenId | null;
  submitted: boolean;
};

// What the navigation needs to know about the screen that's open.
type ScreenState = {
  canGoBack: boolean;
  isReachable: boolean;
  // The screen Back opens: the provider choice from the first screen, null on the provider choice.
  previous: ScreenId | null;
  returnsToReview: boolean;
};

// Once Review has been reached, an earlier screen's Next goes back to it. The provider choice never does.
const canReturnToReview = (
  order: readonly ScreenId[],
  screen: ScreenId,
  furthest: ScreenId,
) => {
  const index = order.indexOf(screen);
  const reviewIndex = order.indexOf(SCREEN_IDS.review);

  return (
    reviewIndex !== -1 &&
    index !== -1 &&
    index < reviewIndex &&
    order.indexOf(furthest) >= reviewIndex
  );
};

// The screen Next opens: the first of the path from the provider choice, otherwise the one after this.
export const getNextScreen = (
  provider: Provider,
  screen: ScreenId,
): ScreenId | undefined => {
  const order = getScreenOrder(provider);

  return screen === SCREEN_IDS.provider
    ? order[0]
    : order[order.indexOf(screen) + 1];
};

// The provider choice has no screen before it; the first screen of the path goes back to it.
const getPreviousScreen = (order: readonly ScreenId[], screen: ScreenId) =>
  screen === SCREEN_IDS.provider
    ? null
    : (order[order.indexOf(screen) - 1] ?? SCREEN_IDS.provider);

// The screens between this one and Review, which Back to review checks before returning.
export const getScreensBeforeReview = (
  provider: Provider,
  screen: ScreenId,
): ScreenId[] => {
  const order = getScreenOrder(provider);

  return order.slice(
    order.indexOf(screen) + 1,
    order.indexOf(SCREEN_IDS.review),
  );
};

export const getScreenState = ({
  furthest,
  provider,
  screen,
  submitted,
}: ScreenStateOptions): ScreenState => {
  if (!screen) {
    return {
      canGoBack: false,
      isReachable: false,
      previous: null,
      returnsToReview: false,
    };
  }

  const order = provider ? getScreenOrder(provider) : [];
  const previous = getPreviousScreen(order, screen);

  return {
    // Back never leads into a screen locked after submitting: once the application is sent, Portal's
    // previous screen is Review, so its Back is hidden. On "Set up payments later" it opens the provider choice.
    canGoBack:
      SCREENS[screen].hasBack &&
      previous !== null &&
      !(submitted && SCREENS[previous].lockedAfterSubmit),
    // The provider choice is always open until submitting; other screens only up to the furthest reached.
    // Once the application is sent, screens marked lockedAfterSubmit close.
    isReachable:
      !(submitted && SCREENS[screen].lockedAfterSubmit) &&
      (screen === SCREEN_IDS.provider ||
        (order.includes(screen) &&
          order.indexOf(screen) <= order.indexOf(furthest))),
    previous,
    returnsToReview: canReturnToReview(order, screen, furthest),
  };
};
