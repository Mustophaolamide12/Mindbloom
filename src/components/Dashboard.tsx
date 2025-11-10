import React, { useState } from 'react';
import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { MoodLogForm } from './MoodLogForm';
import { TrendsView } from './TrendsView';
import { TipModal } from './TipModal';
import { calculateStreak } from '../utils/storage';
import Confetti from 'react-confetti';

export const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'log' | 'trends'>('log');
  const [showConfetti, setShowConfetti] = useState(false);
  const [showTipModal, setShowTipModal] = useState(false);
  const streak = calculateStreak();
  
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  const handleMoodSubmit = () => {
    setShowConfetti(true);
    setTimeout(() => {
      setShowConfetti(false);
      setShowTipModal(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 
                    dark:from-gray-900 dark:via-purple-900 dark:to-gray-800 py-8 px-4">
      {showConfetti && <Confetti />}
      
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-between items-center mb-4">
            <div className="flex-1"></div>
            <h1 className="text-4xl font-bold text-gray-800 dark:text-white flex-1">
              🌸 MoodBloom
            </h1>
            <div className="flex-1 flex justify-end">
              {isConnected ? (
                <button
                  onClick={() => disconnect()}
                  className="px-4 py-2 bg-white dark:bg-gray-800 rounded-lg shadow-md 
                           hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors
                           text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  {address?.slice(0, 6)}...{address?.slice(-4)}
                </button>
              ) : (
                <button
                  onClick={() => connectors[0] && connect({ connector: connectors[0] })}
                  className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 
                           text-white rounded-lg shadow-md hover:from-purple-600 
                           hover:to-pink-600 transition-all text-sm font-semibold"
                >
                  Connect Wallet
                </button>
              )}
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-300">
            Your daily mood & gratitude journal
          </p>
          {streak > 0 && (
            <div className="mt-4 inline-block bg-white dark:bg-gray-800 rounded-full px-6 py-2 shadow-md">
              <span className="text-lg">🔥 {streak} day streak!</span>
            </div>
          )}
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 bg-white dark:bg-gray-800 rounded-2xl p-2 shadow-md">
          <button
            onClick={() => setActiveTab('log')}
            className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
              activeTab === 'log'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            📝 Daily Log
          </button>
          <button
            onClick={() => setActiveTab('trends')}
            className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
              activeTab === 'trends'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            📊 Trends
          </button>
        </div>

        {/* Content */}
        {activeTab === 'log' ? (
          <MoodLogForm onSubmitSuccess={handleMoodSubmit} />
        ) : (
          <TrendsView />
        )}
      </div>

      {/* Tip Modal */}
      <TipModal isOpen={showTipModal} onClose={() => setShowTipModal(false)} />
    </div>
  );
};
