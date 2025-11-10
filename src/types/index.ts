export interface MoodEntry {
  id: string;
  emoji: string;
  text?: string;
  voiceNote?: Blob;
  timestamp: number;
  isAnonymous: boolean;
}

export interface UserSettings {
  privacyMode: 'solo' | 'friends-only';
  notificationsEnabled: boolean;
  timezone: string;
}

export interface TrendData {
  date: string;
  moodScore: number;
  emoji: string;
}

export interface TipConfig {
  amount: string;
  recipientAddress: string;
}

export const CREATOR_ADDRESS = '0x42fE3cBCFf974298eFA3b78ADe54D10a4897D156';
export const USDC_BASE_ADDRESS = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';
