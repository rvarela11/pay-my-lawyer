import { Card, Stack, Typography } from '@mui/material';
import { type ReactNode, useId } from 'react';
import styles from './ReviewSection.module.css';

type Props = { children: ReactNode; title: string };

// One screen's answers on Review, in an outlined card under that screen's name.
export const ReviewSection = ({ children, title }: Props) => {
  const id = useId();

  return (
    <Card
      aria-labelledby={id}
      className={styles.section}
      component='section'
      variant='outlined'
    >
      <Stack spacing={2} useFlexGap>
        <Typography component='h2' id={id} variant='h5'>
          {title}
        </Typography>
        {children}
      </Stack>
    </Card>
  );
};
