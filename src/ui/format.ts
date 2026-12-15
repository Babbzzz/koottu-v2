const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** "Sun 13 Dec, 5:30 pm" in India time, whatever the device zone. */
export function dayTime(iso: string) {
  const d = new Date(new Date(iso).getTime() + 330 * 60000);
  const h = d.getUTCHours(), m = d.getUTCMinutes();
  const hh = ((h + 11) % 12) + 1;
  return `${DAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}, ${hh}${m ? ':' + String(m).padStart(2, '0') : ''} ${h < 12 ? 'am' : 'pm'}`;
}
/** "Sat 12 Dec" in India time, shifted by whole days. */
export function day(iso: string, addDays = 0) {
  const d = new Date(new Date(iso).getTime() + 330 * 60000 + addDays * 86400000);
  return `${DAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
}
