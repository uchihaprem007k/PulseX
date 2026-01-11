import { format, startOfDay, endOfDay, subDays, parseISO, isToday, isYesterday, startOfWeek, endOfWeek, startOfMonth, endOfMonth } from 'date-fns';

export const DateUtils = {
  formatDate: (date: Date | number, formatStr: string = 'yyyy-MM-dd'): string => {
    return format(date, formatStr);
  },

  today: (): string => {
    return format(new Date(), 'yyyy-MM-dd');
  },

  getTodayTimestamp: (): number => {
    return startOfDay(new Date()).getTime();
  },

  getDateRange: (days: number): { start: number; end: number } => {
    const end = endOfDay(new Date()).getTime();
    const start = startOfDay(subDays(new Date(), days - 1)).getTime();
    return { start, end };
  },

  getWeekRange: (): { start: number; end: number } => {
    const now = new Date();
    return {
      start: startOfWeek(now, { weekStartsOn: 1 }).getTime(),
      end: endOfWeek(now, { weekStartsOn: 1 }).getTime(),
    };
  },

  getMonthRange: (): { start: number; end: number } => {
    const now = new Date();
    return {
      start: startOfMonth(now).getTime(),
      end: endOfMonth(now).getTime(),
    };
  },

  isToday: (date: string | Date): boolean => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return isToday(dateObj);
  },

  isYesterday: (date: string | Date): boolean => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return isYesterday(dateObj);
  },

  formatRelativeTime: (timestamp: number): string => {
    const now = Date.now();
    const diff = now - timestamp;
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (seconds < 60) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return format(timestamp, 'MMM d, yyyy');
  },

  formatTime: (timestamp: number): string => {
    return format(timestamp, 'HH:mm');
  },

  formatDateTime: (timestamp: number): string => {
    return format(timestamp, 'MMM d, yyyy HH:mm');
  },
};


