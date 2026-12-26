// Winter season of the brand guide: December 1 to January 6, both included.
// Read in UTC so the result does not depend on the server's time zone.
export function isWinterSeason(date: Date = new Date()): boolean {
  const month = date.getUTCMonth();
  return month === 11 || (month === 0 && date.getUTCDate() <= 6);
}
