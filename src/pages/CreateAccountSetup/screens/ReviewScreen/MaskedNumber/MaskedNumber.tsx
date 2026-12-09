import { VisuallyHidden } from '@/components/VisuallyHidden/VisuallyHidden.tsx';
import { lastFour } from '../formatReview.ts';

type Props = {
  // The masked part shown before the last four digits, like "•••-••-".
  mask: string;
  value: string;
};

// Only the last four digits of an SSN or EIN. Screen readers hear "ending in 6789"
// instead of a run of bullets.
export const MaskedNumber = ({ mask, value }: Props) => {
  const digits = lastFour(value);

  return (
    <>
      <span aria-hidden='true'>{`${mask}${digits}`}</span>
      <VisuallyHidden>{`ending in ${digits}`}</VisuallyHidden>
    </>
  );
};
