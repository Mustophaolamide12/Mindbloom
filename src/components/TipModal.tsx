import React from 'react';
import { useTip } from '../hooks/useTip';

interface TipModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TipModal: React.FC<TipModalProps> = ({ isOpen, onClose }) => {
  const { amount, setAmount, sendTip, isPending, isConfirming, isSuccess } = useTip();

  if (!isOpen) return null;

  const handleTip = () => {
    sendTip(amount);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 max-w-sm mx-4">
        {!isSuccess ? (
          <>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
              Support MoodBloom 💜
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Your mood entry has been saved! Consider supporting the creator with a small tip.
            </p>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Tip Amount (USDC on Base)
              </label>
              <div className="flex gap-2 mb-3">
                {['0.01', '0.02', '0.05'].map((presetAmount) => (
                  <button
                    key={presetAmount}
                    onClick={() => setAmount(presetAmount)}
                    className={`px-4 py-2 rounded-lg border-2 transition-colors ${
                      amount === presetAmount
                        ? 'border-purple-500 bg-purple-50 dark:bg-purple-900'
                        : 'border-gray-300 dark:border-gray-600'
                    }`}
                  >
                    ${presetAmount}
                  </button>
                ))}
              </div>
              <input
                type="number"
                step="0.01"
                min="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg
                         focus:ring-2 focus:ring-purple-500 dark:bg-gray-700 dark:text-white"
                placeholder="Custom amount"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 
                         text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 
                         dark:hover:bg-gray-700 transition-colors"
              >
                Skip
              </button>
              <button
                onClick={handleTip}
                disabled={isPending || isConfirming}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 
                         text-white rounded-lg hover:from-purple-600 hover:to-pink-600 
                         transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isPending || isConfirming ? 'Processing...' : `Tip $${amount}`}
              </button>
            </div>
          </>
        ) : (
          <div className="text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
              Thank You!
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Your support helps keep MoodBloom growing!
            </p>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
