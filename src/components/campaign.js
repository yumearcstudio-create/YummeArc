export const SALE_START = Date.UTC(2027, 0, 1);
export const SALE_END = Date.UTC(2027, 0, 16);
export function saleState(now = Date.now()) {
  const phase = now < SALE_START ? 'upcoming' : now < SALE_END ? 'active' : 'ended';
  const seconds = Math.max(0, Math.ceil(((phase === 'upcoming' ? SALE_START : SALE_END) - now) / 1000));
  return { phase, days: Math.floor(seconds / 86400), hours: Math.floor(seconds / 3600) % 24, minutes: Math.floor(seconds / 60) % 60, seconds: seconds % 60 };
}
