import { describe, it, expect, beforeEach } from '@jest/globals';
import { 
  saveMoodEntry, 
  getMoodEntries, 
  calculateStreak,
  encryptData,
  decryptData
} from '../utils/storage';
import { MoodEntry } from '../types';

describe('Storage Utils', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('Encryption', () => {
    it('should encrypt and decrypt data correctly', () => {
      const testData = 'Hello, MoodBloom!';
      const encrypted = encryptData(testData);
      const decrypted = decryptData(encrypted);
      
      expect(encrypted).not.toBe(testData);
      expect(decrypted).toBe(testData);
    });

    it('should handle special characters', () => {
      const testData = '😊 感谢 café';
      const encrypted = encryptData(testData);
      const decrypted = decryptData(encrypted);
      
      expect(decrypted).toBe(testData);
    });
  });

  describe('Mood Entries', () => {
    it('should save and retrieve mood entries', () => {
      const entry: MoodEntry = {
        id: 'test-123',
        emoji: '😊',
        text: 'Feeling great today!',
        timestamp: Date.now(),
        isAnonymous: false,
      };

      saveMoodEntry(entry);
      const entries = getMoodEntries();

      expect(entries).toHaveLength(1);
      expect(entries[0]).toEqual(entry);
    });

    it('should maintain multiple entries', () => {
      const entry1: MoodEntry = {
        id: 'test-1',
        emoji: '😊',
        timestamp: Date.now(),
        isAnonymous: false,
      };

      const entry2: MoodEntry = {
        id: 'test-2',
        emoji: '😔',
        text: 'Not the best day',
        timestamp: Date.now() + 1000,
        isAnonymous: false,
      };

      saveMoodEntry(entry1);
      saveMoodEntry(entry2);
      
      const entries = getMoodEntries();
      expect(entries).toHaveLength(2);
    });
  });

  describe('Streak Calculation', () => {
    it('should return 0 for no entries', () => {
      const streak = calculateStreak();
      expect(streak).toBe(0);
    });

    it('should calculate streak correctly for consecutive days', () => {
      const now = Date.now();
      const oneDayMs = 24 * 60 * 60 * 1000;

      // Add entries for 3 consecutive days
      for (let i = 0; i < 3; i++) {
        const entry: MoodEntry = {
          id: `test-${i}`,
          emoji: '😊',
          timestamp: now - (i * oneDayMs),
          isAnonymous: false,
        };
        saveMoodEntry(entry);
      }

      const streak = calculateStreak();
      expect(streak).toBe(3);
    });

    it('should break streak for non-consecutive days', () => {
      const now = Date.now();
      const oneDayMs = 24 * 60 * 60 * 1000;

      // Add entry today
      saveMoodEntry({
        id: 'test-1',
        emoji: '😊',
        timestamp: now,
        isAnonymous: false,
      });

      // Add entry 3 days ago (breaking the streak)
      saveMoodEntry({
        id: 'test-2',
        emoji: '😊',
        timestamp: now - (3 * oneDayMs),
        isAnonymous: false,
      });

      const streak = calculateStreak();
      expect(streak).toBe(1); // Only counts today
    });
  });
});
