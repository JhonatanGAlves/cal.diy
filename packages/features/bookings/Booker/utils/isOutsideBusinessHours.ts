import dayjs from "@calcom/dayjs";

const DEFAULT_BUSINESS_HOURS_START = 9;
const DEFAULT_BUSINESS_HOURS_END = 18;

type BusinessHoursRange = {
  /** Hour of day (0-23, inclusive) business hours start at. */
  start: number;
  /** Hour of day (0-23, exclusive) business hours end at. */
  end: number;
};

/**
 * Checks whether a given timeslot falls outside business hours (Monday-Friday, 09:00-18:00 by default)
 * in the provided timezone.
 */
export const isOutsideBusinessHours = (
  slotInIso: string,
  timezone: string,
  businessHours: BusinessHoursRange = { start: DEFAULT_BUSINESS_HOURS_START, end: DEFAULT_BUSINESS_HOURS_END }
): boolean => {
  const slot = dayjs.utc(slotInIso).tz(timezone);

  // dayjs `.day()`: 0 = Sunday, 6 = Saturday
  const isWeekend = slot.day() === 0 || slot.day() === 6;
  if (isWeekend) return true;

  const hour = slot.hour();
  return hour < businessHours.start || hour >= businessHours.end;
};
