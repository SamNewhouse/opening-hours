export type DayState = {
  isOpen: boolean;
  open: string;
  close: string;
};

export type OpeningHoursState = Record<string, DayState>;
