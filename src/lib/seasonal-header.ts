/** Holiday header stays through the end of 5 Jan 2027, India time. */
export const HOLIDAY_HEADER_ENDS_AT = "2027-01-06T00:00:00+05:30";

export function isHolidayHeaderActive(now = new Date()) {
  return now.getTime() < Date.parse(HOLIDAY_HEADER_ENDS_AT);
}
