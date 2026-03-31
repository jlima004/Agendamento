export type Period = 'morning' | 'afternoon' | 'night';

export const PERIODS: Record<Period, { label: string; range: string; hours: number[] }> = {
  morning:   { label: 'Manhã', range: '09h-12h', hours: [9, 10, 11, 12] },
  afternoon: { label: 'Tarde', range: '13h-18h', hours: [13, 14, 15, 16, 17, 18] },
  night:     { label: 'Noite', range: '19h-21h', hours: [19, 20, 21] },
};

export function getPeriodForHour(hourStr: string): Period | null {
  const hour = parseInt(hourStr.split(':')[0], 10);
  if (PERIODS.morning.hours.includes(hour)) return 'morning';
  if (PERIODS.afternoon.hours.includes(hour)) return 'afternoon';
  if (PERIODS.night.hours.includes(hour)) return 'night';
  return null;
}
