import React, { useState } from 'react';
import EmojiPicker from 'emoji-picker-react';
import { useVoiceRecorder } from '../hooks/useVoiceRecorder';
import { saveMoodEntry } from '../utils/storage';
import { MoodEntry } from '../types';

interface MoodLogFormProps {
  onSubmitSuccess: () => void;
}

export const MoodLogForm: React.FC<MoodLogFormProps> = ({ onSubmitSuccess }) => {
  const [selectedEmoji, setSelectedEmoji] = useState('😊');
  const [text, setText] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const {
    isRecording,
    audioBlob,
    audioURL,
    startRecording,
    stopRecording,
    clearRecording,
  } = useVoiceRecorder();

  const handleEmojiClick = (emojiData: any) => {
    setSelectedEmoji(emojiData.emoji);
    setShowEmojiPicker(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const entry: MoodEntry = {
      id: `${Date.now()}-${Math.random()}`,
      emoji: selectedEmoji,
      text: text.trim(),
      voiceNote: audioBlob || undefined,
      timestamp: Date.now(),
      isAnonymous: false,
    };

    saveMoodEntry(entry);
    
    // Reset form
    setText('');
    clearRecording();
    
    onSubmitSuccess();
  };

  const charCount = text.length;
  const maxChars = 140;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        How are you feeling?
      </h2>

      <form onSubmit={handleSubmit}>
        {/* Emoji Selector */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Choose your mood
          </label>
          <button
            type="button"
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            className="text-6xl hover:scale-110 transition-transform"
          >
            {selectedEmoji}
          </button>
          {showEmojiPicker && (
            <div className="mt-2">
              <EmojiPicker onEmojiClick={handleEmojiClick} />
            </div>
          )}
        </div>

        {/* Text Input */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Add a note (optional)
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value.slice(0, maxChars))}
            placeholder="What's on your mind today?"
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg 
                     focus:ring-2 focus:ring-purple-500 focus:border-transparent
                     dark:bg-gray-700 dark:text-white resize-none"
            rows={3}
          />
          <div className="text-right text-sm text-gray-500 mt-1">
            {charCount}/{maxChars}
          </div>
        </div>

        {/* Voice Note */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Voice note (optional, max 30s)
          </label>
          <div className="flex gap-2">
            {!isRecording && !audioURL && (
              <button
                type="button"
                onClick={startRecording}
                className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 
                         transition-colors flex items-center gap-2"
              >
                🎤 Record
              </button>
            )}
            {isRecording && (
              <button
                type="button"
                onClick={stopRecording}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 
                         transition-colors flex items-center gap-2 animate-pulse"
              >
                ⏹️ Stop
              </button>
            )}
            {audioURL && (
              <>
                <audio src={audioURL} controls className="flex-1" />
                <button
                  type="button"
                  onClick={clearRecording}
                  className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
                >
                  🗑️
                </button>
              </>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!selectedEmoji}
          className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white 
                   font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 
                   transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Save Mood Entry
        </button>
      </form>
    </div>
  );
};
