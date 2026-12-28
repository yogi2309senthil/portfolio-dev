export const HOME_ZONE = 'Asia/Kolkata';
const HOME_OFFSET = 330; // minutes ahead of UTC; India has no daylight saving

export function homeTime(now: Date) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: HOME_ZONE, hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(now);
  const read = (type: string) => Number(parts.find((part) => part.type === type)?.value ?? 0);
  return { hour: read('hour'), minute: read('minute') };
}

/** How far the visitor is from Erode, given their Date#getTimezoneOffset(). */
export function describeOffset(visitorOffset: number): string {
  const minutes = HOME_OFFSET + visitorOffset;
  if (minutes === 0) return 'Same time as you';
  const size = Math.abs(minutes);
  const hours = Math.floor(size / 60);
  const rest = size % 60;
  const amount = [hours && `${hours}h`, rest && `${rest}m`].filter(Boolean).join(' ');
  return `${amount} ${minutes > 0 ? 'ahead of' : 'behind'} you`;
}
