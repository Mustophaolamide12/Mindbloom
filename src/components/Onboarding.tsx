import React, { useState } from 'react';
import { saveSettings, getSettings } from '../utils/storage';
import { UserSettings } from '../types';

interface OnboardingProps {
  onComplete: () => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [privacyMode, setPrivacyMode] = useState<'solo' | 'friends-only'>('solo');

  const handleComplete = () => {
    const settings: UserSettings = {
      privacyMode,
      notificationsEnabled: true,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    };
    saveSettings(settings);
    onComplete();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 
                    dark:from-gray-900 dark:via-purple-900 dark:to-gray-800 
                    flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 max-w-md w-full">
        {step === 1 && (
          <>
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">🌸</div>
              <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
                Welcome to MoodBloom
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                Your daily companion for mood tracking and gratitude
              </p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="text-2xl">📝</div>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Track Your Mood</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Log your feelings with emojis, notes, and voice recordings
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-2xl">📊</div>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">See Your Progress</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Visualize patterns and celebrate your journey
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-2xl">🔒</div>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Privacy First</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Your data is encrypted and stays on your device
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white 
                       font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 
                       transition-all"
            >
              Get Started
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              Choose Your Privacy Mode
            </h2>

            <div className="space-y-4 mb-8">
              <button
                onClick={() => setPrivacyMode('solo')}
                className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                  privacyMode === 'solo'
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-900'
                    : 'border-gray-300 dark:border-gray-600 hover:border-purple-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">🔒</div>
                  <div>
                    <h3 className="font-semibold text-gray-800 dark:text-white">Solo Mode</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Keep your entries completely private
                    </p>
                  </div>
                </div>
              </button>

              <button
                onClick={() => setPrivacyMode('friends-only')}
                className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                  privacyMode === 'friends-only'
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-900'
                    : 'border-gray-300 dark:border-gray-600 hover:border-purple-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">👥</div>
                  <div>
                    <h3 className="font-semibold text-gray-800 dark:text-white">Friends Only</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Share anonymous summaries with your follows
                    </p>
                  </div>
                </div>
              </button>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 py-3 border border-gray-300 dark:border-gray-600 
                         text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 
                         dark:hover:bg-gray-700 transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleComplete}
                className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white 
                         font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 
                         transition-all"
              >
                Start Journaling
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
