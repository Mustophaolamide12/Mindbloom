import CryptoJS from 'crypto-js';
import { MoodEntry } from '../types';

const ENCRYPTION_KEY = 'moodbloom-secret-key'; // In production, use env variable
const STORAGE_KEY = 'moodbloom_entries';
const SETTINGS_KEY = 'moodbloom_settings';
const QUEUE_KEY = 'moodbloom_offline_queue';

export const encryptData = (data: string): string => {
  return CryptoJS.AES.encrypt(data, ENCRYPTION_KEY).toString();
};

export const decryptData = (ciphertext: string): string => {
  const bytes = CryptoJS.AES.decrypt(ciphertext, ENCRYPTION_KEY);
  return bytes.toString(CryptoJS.enc.Utf8);
};

export const saveMoodEntry = (entry: MoodEntry): void => {
  const entries = getMoodEntries();
  entries.push(entry);
  const encrypted = encryptData(JSON.stringify(entries));
  localStorage.setItem(STORAGE_KEY, encrypted);
};

export const getMoodEntries = (): MoodEntry[] => {
  const encrypted = localStorage.getItem(STORAGE_KEY);
  if (!encrypted) return [];
  try {
    const decrypted = decryptData(encrypted);
    return JSON.parse(decrypted);
  } catch (error) {
    console.error('Error decrypting mood entries:', error);
    return [];
  }
};

export const saveSettings = (settings: any): void => {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
};

export const getSettings = (): any => {
  const settings = localStorage.getItem(SETTINGS_KEY);
  return settings ? JSON.parse(settings) : null;
};

export const addToOfflineQueue = (action: any): void => {
  const queue = getOfflineQueue();
  queue.push(action);
  localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
};

export const getOfflineQueue = (): any[] => {
  const queue = localStorage.getItem(QUEUE_KEY);
  return queue ? JSON.parse(queue) : [];
};

export const clearOfflineQueue = (): void => {
  localStorage.removeItem(QUEUE_KEY);
};

export const calculateStreak = (): number => {
  const entries = getMoodEntries();
  if (entries.length === 0) return 0;

  const sortedEntries = [...entries].sort((a, b) => b.timestamp - a.timestamp);
  let streak = 1;
  let currentDate = new Date(sortedEntries[0].timestamp);
  currentDate.setHours(0, 0, 0, 0);

  for (let i = 1; i < sortedEntries.length; i++) {
    const entryDate = new Date(sortedEntries[i].timestamp);
    entryDate.setHours(0, 0, 0, 0);
    const diffDays = Math.floor((currentDate.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      streak++;
      currentDate = entryDate;
    } else if (diffDays > 1) {
      break;
    }
  }

  return streak;
};
