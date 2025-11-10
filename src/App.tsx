import React, { useState, useEffect } from 'react';
import { WagmiProvider } from 'wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { config } from './config/wagmi';
import { Dashboard } from './components/Dashboard';
import { Onboarding } from './components/Onboarding';
import { getSettings } from './utils/storage';
import './styles/index.css';

const queryClient = new QueryClient();

function App() {
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const settings = getSettings();
    setHasCompletedOnboarding(!!settings);
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 to-pink-100">
        <div className="text-6xl animate-pulse">🌸</div>
      </div>
    );
  }

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        {hasCompletedOnboarding ? (
          <Dashboard />
        ) : (
          <Onboarding onComplete={() => setHasCompletedOnboarding(true)} />
        )}
      </QueryClientProvider>
    </WagmiProvider>
  );
}

export default App;
