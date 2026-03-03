
export enum StatType {
  Health = 'Health',
  Learning = 'Learning',
  Projects = 'Projects',
  Career = 'Career',
  Practice = 'Practice'
}

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  completedAt?: number;
  createdAt: number;
}

export interface StatData {
  type: StatType;
  xp: number;
  tasks: Task[];
  isActive: boolean;
  lastBonusAwardedAt?: number;
}

export interface Character {
  id: string;
  name: string;
  imageUrl: string;
}

export interface PlayerProfile {
  name: string;
  characterId: string;
  stats: Record<StatType, StatData>;
  inventory: string[];
  isOnboarded: boolean;
  lastBonusCheckAt: number;
}

export type AppView = 'home' | 'stat-detail' | 'inventory' | 'onboarding' | 'stats-config';

export interface AppState {
  profile: PlayerProfile;
  activeStatType: StatType | null;
  view: AppView;
}
