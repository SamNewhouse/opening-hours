import { DayState } from './types';

/**
 * Retrieves opening hours from session storage or initializes default values.
 */
export const getOpeningHours = (days: string[]): Record<string, DayState> => JSON.parse(sessionStorage.getItem('openingHours') || JSON.stringify(Object.fromEntries(days.map((day) => [day, { open: '', close: '', isOpen: false }]))));

/**
 * Toggles a day's open status and resets times when toggled off.
 */
export const toggleDay = (prev: Record<string, DayState>, day: string) => {
  const updated = { ...prev, [day]: { ...prev[day], isOpen: !prev[day].isOpen, open: '', close: '' } };
  sessionStorage.setItem('openingHours', JSON.stringify(updated));
  return updated;
};

/**
 * Updates a day's opening or closing time while ensuring a valid time order.
 */
export const updateTime = (prev: Record<string, DayState>, day: string, type: 'open' | 'close', value: string) => {
  const updatedDay = { ...prev[day], [type]: value };

  if (type === 'close' && updatedDay.open && value < updatedDay.open) return prev;
  if (type === 'open' && updatedDay.close && value > updatedDay.close) updatedDay.close = value;

  const updated = { ...prev, [day]: updatedDay };
  sessionStorage.setItem('openingHours', JSON.stringify(updated));
  return updated;
};

/**
 * Saves the opening hours state to session storage.
 */
export const saveOpeningHours = (openingHours: Record<string, DayState>) => {
  sessionStorage.setItem('openingHours', JSON.stringify(openingHours));
};

/**
 * Ensures all open days have both opening and closing times set.
 */
export const validateOpeningHours = (openingHours: Record<string, DayState>) => Object.values(openingHours).every((day) => !day.isOpen || (day.open && day.close));
