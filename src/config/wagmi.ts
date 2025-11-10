import { http, createConfig } from 'wagmi';
import { base } from 'wagmi/chains';
import { farcasterMiniApp } from '@farcaster/miniapp-wagmi-connector';

// Wagmi configuration for Base chain with Farcaster Mini App connector
export const config = createConfig({
  chains: [base],
  transports: { 
    [base.id]: http() 
  },
  connectors: [
    farcasterMiniApp()
  ],
});
