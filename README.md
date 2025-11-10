# 🌸 MoodBloom

A Farcaster Mini App for daily mood tracking and gratitude journaling with integrated tipping on Base.

## Features

- 📝 **Daily Mood Logging**: Track your mood with emojis, text notes, and voice recordings
- 📊 **Trend Visualization**: View your mood patterns over time with interactive charts
- 💜 **Creator Tips**: Support the creator with USDC tips on Base (optional)
- 🔒 **Privacy First**: Client-side encryption for your personal notes
- 🌙 **Dark Mode**: Beautiful zen UI with light and dark themes
- 🔥 **Streak Tracking**: Build daily check-in habits
- 🎨 **NFT Rewards**: Earn badges for 7-day streaks

## Tech Stack

- React 18 + TypeScript
- Vite for blazing fast builds
- Wagmi + Viem for Web3 integration
- Tailwind CSS for styling
- Recharts for data visualization
- Farcaster Frame SDK for Mini App integration

## Prerequisites

Due to npm permission issues on your system, you'll need to fix npm cache permissions first:

```bash
sudo chown -R 501:20 "/Users/user/.npm"
```

## Installation

1. Navigate to the project directory:
```bash
cd /Users/user/Documents/moodbloom
```

2. Install dependencies:
```bash
npm install
```

3. Copy environment variables:
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Building for Production

```bash
npm run build
```

## Deployment to Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Configure your production domain in `public/.well-known/farcaster.json`

## Environment Variables

- `VITE_CREATOR_ADDRESS`: Wallet address for tips (default: 0x42fE3cBCFf974298eFA3b78ADe54D10a4897D156)
- `VITE_USDC_BASE_ADDRESS`: USDC contract on Base (default: 0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913)
- `VITE_ENCRYPTION_KEY`: Encryption key for local storage (change in production!)

## Usage

1. **Log Your Mood**: Choose an emoji that represents your current mood
2. **Add Details**: Optionally add text notes (max 140 chars) or voice recordings (max 30s)
3. **Submit**: Save your entry and celebrate with confetti!
4. **Tip (Optional)**: Support the creator with a micro-tip (0.01-0.05 USDC)
5. **View Trends**: Check your mood patterns and share summaries with friends

## Privacy & Security

- All mood entries are encrypted using AES encryption before storage
- Voice notes are stored locally in IndexedDB
- Anonymous sharing hashes user IDs
- Offline queue ensures no data loss

## Testing

Run unit tests:
```bash
npm test
```

Run E2E tests:
```bash
npm run test:e2e
```

## License

MIT

## Support

If you enjoy MoodBloom, consider tipping the creator at: `0x42fE3cBCFf974298eFA3b78ADe54D10a4897D156`
