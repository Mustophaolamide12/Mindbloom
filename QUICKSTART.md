# 🌸 MoodBloom - Quick Start Guide

Welcome to MoodBloom! Get started in 3 simple steps.

## Step 1: Fix NPM Permissions (One-time setup)

Your system has npm cache permission issues. Run this command once:

```bash
sudo chown -R 501:20 "/Users/user/.npm"
```

Enter your password when prompted. This fixes npm and won't affect anything else.

## Step 2: Setup Project

```bash
cd /Users/user/Documents/moodbloom
./setup.sh
```

This will:
- Install all dependencies
- Create your `.env` file
- Prepare the project for development

## Step 3: Start Developing

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser!

---

## What You Get

✨ **Complete Farcaster Mini App** with:
- Daily mood tracking with emojis
- Voice note recording
- Beautiful trend visualizations
- USDC tipping on Base
- NFT streak badges
- Privacy-first encrypted storage
- Dark mode support
- Mobile-first responsive design

## Project Structure

```
moodbloom/
├── src/
│   ├── components/      # React components
│   │   ├── Dashboard.tsx
│   │   ├── MoodLogForm.tsx
│   │   ├── TipModal.tsx
│   │   ├── TrendsView.tsx
│   │   └── Onboarding.tsx
│   ├── hooks/          # Custom React hooks
│   │   ├── useTip.ts
│   │   ├── useVoiceRecorder.ts
│   │   └── useStreakNFT.ts
│   ├── config/         # Configuration files
│   │   └── wagmi.ts
│   ├── utils/          # Utility functions
│   │   ├── storage.ts
│   │   └── farcaster.ts
│   ├── types/          # TypeScript types
│   │   └── index.ts
│   ├── styles/         # CSS styles
│   │   └── index.css
│   ├── App.tsx         # Main app component
│   └── main.tsx        # Entry point
├── public/
│   └── .well-known/
│       └── farcaster.json  # Farcaster manifest
├── tests/              # Test files
│   └── e2e.spec.ts
└── Configuration files
```

## Key Features Implemented

### 1. Mood Logging
- **Location:** `src/components/MoodLogForm.tsx`
- Emoji picker for mood selection
- Text input (max 140 chars)
- Voice recording (max 30s)
- Local encrypted storage

### 2. Tipping System
- **Location:** `src/hooks/useTip.ts`, `src/components/TipModal.tsx`
- USDC transfers on Base
- Wagmi integration
- Pre-filled amounts (0.01, 0.02, 0.05)
- Success/failure handling

### 3. Trends Visualization
- **Location:** `src/components/TrendsView.tsx`
- Recharts line graph
- 30-day mood history
- Average calculations
- Share functionality

### 4. Streak Tracking
- **Location:** `src/utils/storage.ts`
- Automatic daily streak calculation
- 7-day milestone for NFT
- Visual streak counter

### 5. NFT Rewards
- **Location:** `src/hooks/useStreakNFT.ts`
- ERC-721 minting for 7-day streaks
- Base network integration
- Wagmi contract interaction

### 6. Privacy & Security
- **Location:** `src/utils/storage.ts`
- AES encryption for entries
- Client-side only storage
- No server required
- Anonymous sharing option

### 7. Farcaster Integration
- **Location:** `src/utils/farcaster.ts`, `public/.well-known/farcaster.json`
- Frame v2 manifest
- Notification scheduling
- Cast sharing
- Wallet connection

## Customization

### Change Creator Address

Edit `.env`:
```bash
VITE_CREATOR_ADDRESS=0xYOUR_ADDRESS_HERE
```

### Modify Tip Amounts

Edit `src/components/TipModal.tsx`:
```typescript
{['0.01', '0.02', '0.05'].map((presetAmount) => (
  // Change these values
```

### Update App Name/Theme

Edit `src/components/Dashboard.tsx` and `tailwind.config.js`

### Configure NFT Contract

Edit `src/hooks/useStreakNFT.ts`:
```typescript
const STREAK_NFT_ADDRESS = 'YOUR_CONTRACT_ADDRESS';
```

## Testing

### Unit Tests
```bash
npm test                # Run once
npm run test:watch      # Watch mode
npm run test:coverage   # With coverage
```

### E2E Tests
```bash
npm run test:e2e        # Run E2E tests
npm run test:e2e:ui     # Interactive UI mode
```

## Deployment

### Quick Deploy to Vercel

```bash
npm run deploy:preview  # Preview deployment
npm run deploy          # Production deployment
```

### Full Deployment Guide

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete instructions.

## Development Tips

### Hot Reload
Vite provides instant hot module replacement. Just save files and see changes immediately.

### Dark Mode
Automatically adapts to system preferences. Test both:
- macOS: System Preferences → General → Appearance
- Chrome DevTools: Command Palette → "Render" → "Emulate CSS prefers-color-scheme"

### Mobile Testing
1. Start dev server: `npm run dev`
2. Find your local IP: `ifconfig | grep inet`
3. Access from phone: `http://YOUR_IP:3000`

### Debugging
- React DevTools extension recommended
- Check browser console for errors
- Use `console.log` freely during development

## Common Issues

### "Cannot find module" errors
These are expected before running `npm install`. TypeScript errors will resolve after dependency installation.

### Port already in use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Build fails
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

1. **Customize the app** - Make it yours!
2. **Test on mobile** - Especially in Warpcast
3. **Deploy to Vercel** - Share with the world
4. **Get Farcaster approval** - Register as Mini App
5. **Add analytics** - Track user engagement
6. **Deploy NFT contract** - For streak rewards

## Resources

- [Full README](./README.md)
- [Deployment Guide](./DEPLOYMENT.md)
- [Farcaster Docs](https://docs.farcaster.xyz)
- [Wagmi Docs](https://wagmi.sh)
- [Base Network](https://base.org)

## Support

Questions or issues? Check:
1. TypeScript errors (most resolve after `npm install`)
2. Browser console for runtime errors
3. Network tab for API failures
4. Farcaster manifest validation

## Happy Coding! 🌸

Your MoodBloom app is ready to grow. Start by running:

```bash
./setup.sh
npm run dev
```

Then visit http://localhost:3000 and log your first mood! ✨
