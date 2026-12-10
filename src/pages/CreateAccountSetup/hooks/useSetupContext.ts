import { useOutletContext } from 'react-router';
import type { Provider } from '../ids.ts';

// What the wizard layout shares with its screens through <Outlet context>.
export type SetupContext = { provider: Provider | null };

export const useSetupContext = () => useOutletContext<SetupContext>();
