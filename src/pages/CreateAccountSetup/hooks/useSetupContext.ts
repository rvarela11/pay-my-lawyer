import { useOutletContext } from 'react-router';
import type { Provider } from '../ids.ts';

// What the wizard layout shares with its screens through <Outlet context>.
// isSubmitting: the application is on its way, so Review's Edit links are closed.
// submitError: why the last submit failed, shown on Review.
export type SetupContext = {
  isSubmitting: boolean;
  provider: Provider | null;
  submitError: string | null;
};

export const useSetupContext = () => useOutletContext<SetupContext>();
