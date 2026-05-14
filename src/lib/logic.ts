import { startOfDay, subDays } from 'date-fns';
import { MoodEntry } from '../types';

export const startOfDayMillis = (timestamp: number): number => {
  return startOfDay(new Date(timestamp)).getTime();
};

export const calculateRatingsCount = (entries: MoodEntry[]): number => {
  return entries.filter(e => e.moodIndex > 0).length;
};

export const getRussianRatingForm = (count: number): string => {
  const lastDigit = count % 10;
  const lastTwoDigits = count % 100;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
    return 'оценок';
  }
  if (lastDigit === 1) {
    return 'оценка';
  }
  if (lastDigit >= 2 && lastDigit <= 4) {
    return 'оценки';
  }
  return 'оценок';
};

export const getGreeting = (userName: string): string => {
  const hour = new Date().getHours();
  let greeting = '';
  let emoji = '';

  if (hour >= 5 && hour < 12) {
    greeting = 'Доброе утро';
    emoji = '☀️';
  } else if (hour >= 12 && hour < 18) {
    greeting = 'Хорошего дня';
    emoji = '🌤️';
  } else {
    greeting = 'Добрый вечер';
    emoji = '🌙';
  }

  return `${greeting},\n${userName || 'друг'} ${emoji}`;
};

export const pluralizeRecords = (count: number): string => {
  const lastDigit = count % 10;
  const lastTwoDigits = count % 100;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
    return `${count} записей`;
  }
  if (lastDigit === 1) {
    return `${count} запись`;
  }
  if (lastDigit >= 2 && lastDigit <= 4) {
    return `${count} записи`;
  }
  return `${count} записей`;
};

export const shouldShowDetailPrompt = (): boolean => {
  const hour = new Date().getHours();
  return hour >= 20;
};
