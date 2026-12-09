import { Stack, Typography } from '@mui/material';
import { useId } from 'react';
import {
  type OwnerRow,
  totalOwnership,
} from '@/pages/CreateAccountSetup/components/owners/OwnersList/toOwnerRows.ts';
import styles from './OwnershipSplit.module.css';

type Props = { rows: OwnerRow[] };

// Everyone's share, you first, then the total under a 2px ink line, like the owners screen.
export const OwnershipSplit = ({ rows }: Props) => {
  const id = useId();

  return (
    <Stack spacing={1.5} useFlexGap>
      <Typography component='h3' id={id} variant='subtitle2'>
        Ownership
      </Typography>
      <Stack
        aria-labelledby={id}
        className={styles.list}
        component='dl'
        spacing={1}
        useFlexGap
      >
        {rows.map((row) => (
          <Stack
            key={row.id}
            className={styles.line}
            component='div'
            direction='row'
            spacing={2}
            useFlexGap
          >
            <Typography className={styles.name} component='dt'>
              {row.name}
            </Typography>
            <Typography className={styles.percent} component='dd'>
              {`${row.ownership}%`}
            </Typography>
          </Stack>
        ))}
        <Stack
          className={`${styles.line} ${styles.total}`}
          component='div'
          direction='row'
          spacing={2}
          useFlexGap
        >
          <Typography component='dt' variant='subtitle2'>
            Total
          </Typography>
          <Typography
            className={styles.percent}
            component='dd'
            variant='subtitle2'
          >
            {`${totalOwnership(rows)}%`}
          </Typography>
        </Stack>
      </Stack>
    </Stack>
  );
};
