import { useOutletContext } from 'react-router';
import type { Provider } from '../ids.ts';

// What the wizard layout shares with its screens through <Outlet context>.
// isSubmitting: the application is on its way, so Review's Edit links are closed.
export type SetupContext = { isSubmitting: boolean; provider: Provider | null };

export const useSetupContext = () => useOutletContext<SetupContext>();
