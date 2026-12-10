import type { Dayjs } from 'dayjs';

type Address = {
  city: string;
  line1: string;
  line2: string;
  state: string;
  zip: string;
};

// Street lines, then "City, ST 78701", one per line; an empty Address 2 is left out.
export const formatAddress = ({ city, line1, line2, state, zip }: Address) =>
  [line1, line2, `${city}, ${state} ${zip}`].filter(Boolean).join('\n');

export const formatDate = (date: Dayjs | null) =>
  date?.format('MM/DD/YYYY') ?? '';

export const lastFour = (value: string) => value.replace(/\D/g, '').slice(-4);
