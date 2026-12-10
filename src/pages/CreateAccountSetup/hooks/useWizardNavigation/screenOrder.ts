import {
  type Provider,
  SCREEN_IDS,
  type ScreenId,
} from '@/pages/CreateAccountSetup/ids.ts';
import { getScreenOrder } from '@/pages/CreateAccountSetup/steps.ts';

// Once Review has been reached, an earlier screen's Next goes back to it. The provider choice never does.
export const canReturnToReview = (
  provider: Provider | null,
  screen: ScreenId | null,
  furthest: ScreenId,
): boolean => {
  if (!provider || !screen) {
    return false;
  }

  const order = getScreenOrder(provider);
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
