import { test, expect } from '@playwright/test';

test.describe('MoodBloom E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
  });

  test('should display the app title', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('MoodBloom');
  });

  test('should be able to select a mood emoji', async ({ page }) => {
    const emojiButton = page.locator('button[type="button"]').first();
    await emojiButton.click();
  });

  test('should submit a mood entry', async ({ page }) => {
    // Select emoji
    const emojiButton = page.locator('button[type="button"]').first();
    await emojiButton.click();

    // Add text note
    const textarea = page.locator('textarea');
    await textarea.fill('Feeling grateful today!');

    // Submit
    const submitButton = page.locator('button[type="submit"]');
    await submitButton.click();

    // Should show tip modal after confetti
    await page.waitForTimeout(2500);
    await expect(page.locator('text=Support MoodBloom')).toBeVisible();
  });

  test('should switch between tabs', async ({ page }) => {
    const trendsTab = page.locator('text=📊 Trends');
    await trendsTab.click();
    
    await expect(page.locator('text=Your Mood Trends')).toBeVisible();
  });
});
