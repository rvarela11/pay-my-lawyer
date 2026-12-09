import { Stack } from '@mui/material';
import type { ReactNode } from 'react';
import styles from './ReviewDetails.module.css';

type Props = { children: ReactNode };

// The <dl> that holds a section's or a person's ReviewDetail rows.
export const ReviewDetails = ({ children }: Props) => (
  <Stack className={styles.list} component='dl' spacing={1.5} useFlexGap>
    {children}
  </Stack>
);
