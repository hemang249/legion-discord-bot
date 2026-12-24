const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const TUESDAY = 2;
const SUNDAY = 0;

function ordinal(n: number): string {
  const suffixes = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (suffixes[(v - 20) % 10] || suffixes[v] || suffixes[0]);
}

export function getPollDates(days: number, skipClonkDays: boolean): string[] {
  const dates: string[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < days; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);

    const weekday = date.getDay();
    if (skipClonkDays && (weekday === TUESDAY || weekday === SUNDAY)) continue;

    dates.push(`${WEEKDAYS[weekday]}, ${ordinal(date.getDate())} ${MONTHS[date.getMonth()]}`);
  }

  return dates;
}
