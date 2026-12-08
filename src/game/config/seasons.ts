import { createContext, useContext } from 'react';

export type SeasonKey = 'summer' | 'spring' | 'autumn' | 'winter';

export const SeasonContext = createContext<SeasonKey>('summer');

export function useSeason(): SeasonKey {
  return useContext(SeasonContext);
}

export interface SeasonMeta {
  key: SeasonKey;
  label: string;
  emoji: string;
  groundBand: number;
  treeIndex: number;
  fallbackBg: string;
}

export const SEASONS: SeasonMeta[] = [
  { key: 'spring', label: 'Spring', emoji: '🌸', groundBand: 1, treeIndex: 1, fallbackBg: '#66af35' },
  { key: 'summer', label: 'Summer', emoji: '🌿', groundBand: 0, treeIndex: 0, fallbackBg: '#5ea832' },
  { key: 'autumn', label: 'Autumn', emoji: '🍂', groundBand: 2, treeIndex: 2, fallbackBg: '#e28f00' },
  { key: 'winter', label: 'Winter', emoji: '❄️', groundBand: 3, treeIndex: 3, fallbackBg: '#b7d7cf' },
];

export function getSeasonFromMonth(date = new Date()): SeasonKey {
  const month = date.getMonth(); // 0 = Jan .. 11 = Dec
  if (month >= 2 && month <= 4) return 'spring'; // Mar-May
  if (month >= 5 && month <= 7) return 'summer'; // Jun-Aug
  if (month >= 8 && month <= 10) return 'autumn'; // Sep-Nov
  return 'winter'; // Dec-Feb
}
