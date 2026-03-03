
import { StatType, Character } from './types';

export const CHARACTERS: Character[] = [
  { id: 'char1', name: 'Scribe', imageUrl: 'char1.png' },
  { id: 'char2', name: 'Gardener', imageUrl: 'char2.png' },
  { id: 'char3', name: 'Architect', imageUrl: 'char3.png' },
  { id: 'char4', name: 'Navigator', imageUrl: 'char4.png' },
];

export const STAT_ICONS: Record<StatType, string> = {
  [StatType.Health]: 'health.png',
  [StatType.Learning]: 'learning.png',
  [StatType.Projects]: 'projects.png',
  [StatType.Career]: 'career.png',
  [StatType.Practice]: 'practice.png',
};

export const INITIAL_STATS: Record<StatType, { isActive: boolean }> = {
  [StatType.Health]: { isActive: false },
  [StatType.Learning]: { isActive: false },
  [StatType.Projects]: { isActive: false },
  [StatType.Career]: { isActive: false },
  [StatType.Practice]: { isActive: false },
};

export const MOTTO = "The less you focus on, the more you grow.";
