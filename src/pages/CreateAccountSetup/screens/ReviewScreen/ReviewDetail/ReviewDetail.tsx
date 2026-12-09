import { Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import styles from './ReviewDetail.module.css';

type Props = { children: ReactNode; label: string };

// One label/value pair in a <dl>: the label in a narrow column beside the value from 600px,
// above it on phones.
export const ReviewDetail = ({ children, label }: Props) => (
  <Stack
    component='div'
    direction={{ sm: 'row', xs: 'column' }}
    spacing={{ sm: 2, xs: 0 }}
    useFlexGap
  >
    <Typography className={styles.term} component='dt' variant='body2'>
      {label}
    </Typography>
    <Typography className={styles.value} component='dd'>
      {children}
    </Typography>
  </Stack>
);
