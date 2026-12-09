import type { Dayjs } from 'dayjs';

type Address = {
  city: string;
  line1: string;
  line2: string;
  state: string;
  zip: string;
};

// Street lines, then "City, ST 78701", one per line. The form keeps answers as typed (Next only
// validates), so lines are trimmed here and an Address 2 of only spaces is left out.
export const formatAddress = ({ city, line1, line2, state, zip }: Address) =>
  [line1, line2, `${city.trim()}, ${state} ${zip.trim()}`]
    .map((line) => line.trim())
    .filter(Boolean)
    .join('\n');

export const formatDate = (date: Dayjs | null) =>
  date?.format('MM/DD/YYYY') ?? '';

export const lastFour = (value: string) => value.replace(/\D/g, '').slice(-4);
