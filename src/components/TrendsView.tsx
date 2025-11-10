import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getMoodEntries } from '../utils/storage';
import { TrendData } from '../types';

const moodToScore: Record<string, number> = {
  '😢': 1, '😔': 2, '😐': 3, '🙂': 4, '😊': 5, '😄': 6, '🤩': 7,
  '❤️': 6, '🌟': 7, '✨': 6, '🎉': 7, '💪': 6, '🌈': 7
};

export const TrendsView: React.FC = () => {
  const entries = getMoodEntries();
  
  const trendData: TrendData[] = entries
    .slice(-30)
    .map(entry => ({
      date: new Date(entry.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      moodScore: moodToScore[entry.emoji] || 5,
      emoji: entry.emoji
    }));

  const averageMood = trendData.length > 0
    ? (trendData.reduce((sum, d) => sum + d.moodScore, 0) / trendData.length).toFixed(1)
    : '0';

  const mostFrequentEmoji = entries.length > 0
    ? entries.reduce((acc, entry) => {
        acc[entry.emoji] = (acc[entry.emoji] || 0) + 1;
        return acc;
      }, {} as Record<string, number>)
    : {};

  const topEmoji = Object.entries(mostFrequentEmoji)
    .sort(([, a], [, b]) => b - a)[0]?.[0] || '😊';

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Your Mood Trends
      </h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-purple-50 dark:bg-purple-900 rounded-xl p-4">
          <div className="text-3xl mb-2">{topEmoji}</div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Most Frequent</div>
        </div>
        <div className="bg-pink-50 dark:bg-pink-900 rounded-xl p-4">
          <div className="text-3xl mb-2">{averageMood}/7</div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Avg Mood Score</div>
        </div>
      </div>

      {/* Chart */}
      {trendData.length > 0 ? (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="date" 
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              domain={[0, 7]}
              style={{ fontSize: '12px' }}
            />
            <Tooltip />
            <Line 
              type="monotone" 
              dataKey="moodScore" 
              stroke="#a855f7" 
              strokeWidth={3}
              dot={{ fill: '#a855f7', r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          No mood entries yet. Start logging to see your trends!
        </div>
      )}

      {/* Share Button */}
      <button
        onClick={() => {
          const text = `I've been tracking my mood with MoodBloom! My average mood score is ${averageMood}/7 ${topEmoji}`;
          // In production, integrate with Farcaster cast API
          navigator.clipboard.writeText(text);
          alert('Summary copied to clipboard!');
        }}
        className="mt-6 w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white 
                 font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
      >
        Share Summary
      </button>
    </div>
  );
};
