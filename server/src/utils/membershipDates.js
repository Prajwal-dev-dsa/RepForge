const IST_OFFSET_MS = 330 * 60 * 1000;

/**
 * Adds calendar months in Asia/Kolkata (UTC+05:30, no DST) with end-of-month clamping.
 * Example: 31 Jan + 1 month -> 28 Feb (or 29 Feb in a leap year).
 */
export function addCalendarMonthsKolkata(startDate, monthsToAdd) {
  const start = startDate instanceof Date ? startDate : new Date(startDate);
  if (Number.isNaN(start.getTime())) {
    throw new Error('Invalid start date for calendar-month calculation.');
  }
  if (!Number.isInteger(monthsToAdd) || monthsToAdd <= 0) {
    throw new Error('monthsToAdd must be a positive integer.');
  }

  const shifted = new Date(start.getTime() + IST_OFFSET_MS);
  const year = shifted.getUTCFullYear();
  const month = shifted.getUTCMonth();
  const day = shifted.getUTCDate();
  const hour = shifted.getUTCHours();
  const minute = shifted.getUTCMinutes();
  const second = shifted.getUTCSeconds();
  const ms = shifted.getUTCMilliseconds();

  const totalMonths = year * 12 + month + monthsToAdd;
  const targetYear = Math.floor(totalMonths / 12);
  const targetMonth = totalMonths % 12;

  const daysInTargetMonth = new Date(Date.UTC(targetYear, targetMonth + 1, 0)).getUTCDate();
  const clampedDay = Math.min(day, daysInTargetMonth);

  const targetShiftedMs = Date.UTC(
    targetYear,
    targetMonth,
    clampedDay,
    hour,
    minute,
    second,
    ms
  );

  return new Date(targetShiftedMs - IST_OFFSET_MS);
}

/**
 * startAt is inclusive, expiresAt is exclusive: startAt <= now < expiresAt
 */
export function isMembershipValidAt(startAt, expiresAt, now = new Date()) {
  const startMs = new Date(startAt).getTime();
  const endMs = new Date(expiresAt).getTime();
  const nowMs = new Date(now).getTime();
  return nowMs >= startMs && nowMs < endMs;
}
