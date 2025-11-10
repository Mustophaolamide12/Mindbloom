# MoodBloom Deployment Guide

## Prerequisites

Before deploying MoodBloom, ensure you have:

1. **Fixed npm permissions** on your local machine:
   ```bash
   sudo chown -R $(id -u):$(id -g) "$HOME/.npm"
   ```

2. **Vercel account** (free tier works)

3. **Base wallet address** for receiving tips (default: 0x42fE3cBCFf974298eFA3b78ADe54D10a4897D156)

## Local Development Setup

1. **Run the setup script:**
   ```bash
   cd /Users/user/Documents/moodbloom
   ./setup.sh
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Access the app:**
   Open [http://localhost:3000](http://localhost:3000)

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

## Deploying to Vercel

### Option 1: Vercel CLI (Recommended)

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel
   ```

4. **Deploy to production:**
   ```bash
   vercel --prod
   ```

### Option 2: Vercel Dashboard

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your Git repository
3. Configure build settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Add environment variables (optional):
   - `VITE_CREATOR_ADDRESS`
   - `VITE_USDC_BASE_ADDRESS`
   - `VITE_ENCRYPTION_KEY`
5. Click "Deploy"

## Post-Deployment Configuration

### 1. Update Farcaster Manifest

Edit `public/.well-known/farcaster.json` with your production URL:

```json
{
  "frame": {
    "homeUrl": "https://your-domain.vercel.app",
    "iconUrl": "https://your-domain.vercel.app/icon.png",
    "imageUrl": "https://your-domain.vercel.app/preview.png",
    "splashImageUrl": "https://your-domain.vercel.app/splash.png"
  }
}
```

### 2. Add Assets

Upload these files to your `public/` directory:
- `icon.png` - App icon (512x512px recommended)
- `preview.png` - Social preview image (1200x630px)
- `splash.png` - Splash screen (1080x1920px)

### 3. Configure Custom Domain (Optional)

In Vercel dashboard:
1. Go to your project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Update DNS records as instructed

## Farcaster Integration

### Register as Mini App

1. Go to [Warpcast](https://warpcast.com)
2. Navigate to developer settings
3. Register your app with:
   - **Name:** MoodBloom
   - **Manifest URL:** `https://your-domain.vercel.app/.well-known/farcaster.json`
   - **Category:** Lifestyle/Wellness

### Enable Notifications

1. Configure webhook endpoint (if implementing server-side)
2. Test notification permissions in-app
3. Schedule daily reminders via Farcaster API

## Smart Contract Deployment (Optional)

For NFT streak badges:

1. **Deploy ERC-721 contract on Base:**
   ```solidity
   // Simple streak NFT contract
   // Deploy using Remix or Hardhat
   ```

2. **Update contract address:**
   Edit `src/hooks/useStreakNFT.ts`:
   ```typescript
   const STREAK_NFT_ADDRESS = 'YOUR_DEPLOYED_CONTRACT_ADDRESS';
   ```

## Monitoring & Analytics

### Enable Error Tracking

Add Sentry or similar:
```bash
npm install @sentry/react
```

### Add Analytics

Consider adding:
- Vercel Analytics (built-in)
- PostHog for user behavior
- Custom events for mood tracking

## Security Checklist

- [ ] Change `VITE_ENCRYPTION_KEY` to a secure random value
- [ ] Enable HTTPS (automatic on Vercel)
- [ ] Review CORS settings if adding API endpoints
- [ ] Audit wallet connection security
- [ ] Test tip transaction flows on testnet first
- [ ] Implement rate limiting for API calls (if any)

## Testing in Production

1. **Verify wallet connection:**
   - Test on both mobile (Warpcast) and desktop
   - Ensure Base network is correctly configured

2. **Test tip flow:**
   - Use small amounts (0.01 USDC) first
   - Verify transactions on Base block explorer

3. **Check notifications:**
   - Test evening reminders
   - Verify notification permissions

4. **Mobile testing:**
   - Open in Warpcast mobile app
   - Test all features on smaller screens
   - Verify touch interactions

## Troubleshooting

### Build Failures

If build fails on Vercel:
```bash
# Clear cache and rebuild locally
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Wallet Connection Issues

- Ensure Wagmi is properly configured for Base
- Check that users have Base network added to wallet
- Verify USDC contract address is correct

### Farcaster Frame Not Loading

- Validate manifest JSON at `/.well-known/farcaster.json`
- Check all URLs are HTTPS
- Verify frame version is "2"

## Updating the App

1. Make changes locally
2. Test thoroughly:
   ```bash
   npm run build
   npm run preview
   ```
3. Commit changes
4. Deploy:
   ```bash
   vercel --prod
   ```

## Support & Maintenance

- Monitor Vercel analytics for usage patterns
- Check error logs regularly
- Update dependencies monthly:
  ```bash
  npm outdated
  npm update
  ```
- Test on new Warpcast versions when released

## Useful Commands

```bash
# Development
npm run dev              # Start dev server
npm run build           # Build for production
npm run preview         # Preview production build locally
npm run lint            # Run ESLint

# Testing
npm test                # Run unit tests
npm run test:e2e       # Run E2E tests

# Deployment
vercel                  # Deploy to preview
vercel --prod          # Deploy to production
vercel logs            # View deployment logs
```

## Resources

- [Vite Documentation](https://vitejs.dev/)
- [Vercel Documentation](https://vercel.com/docs)
- [Farcaster Frames Spec](https://docs.farcaster.xyz/reference/frames/spec)
- [Wagmi Documentation](https://wagmi.sh/)
- [Base Network](https://base.org/)

## License

MIT - See LICENSE file for details
