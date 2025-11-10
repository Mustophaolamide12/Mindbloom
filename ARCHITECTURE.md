# MoodBloom Architecture

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         MOODBLOOM APP                           │
│                    (Farcaster Mini App)                         │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │
            ┌─────────────────┴─────────────────┐
            │                                   │
            ▼                                   ▼
    ┌───────────────┐                  ┌────────────────┐
    │   Frontend    │                  │   Blockchain   │
    │  React + TS   │                  │   Base L2      │
    └───────────────┘                  └────────────────┘
            │                                   │
            │                                   │
    ┌───────┴────────┐                 ┌───────┴────────┐
    │                │                 │                │
    ▼                ▼                 ▼                ▼
┌────────┐    ┌──────────┐     ┌──────────┐    ┌──────────┐
│ Local  │    │Farcaster │     │   USDC   │    │ Streak   │
│Storage │    │   SDK    │     │ Contract │    │   NFT    │
└────────┘    └──────────┘     └──────────┘    └──────────┘
```

## Component Hierarchy

```
App (Wagmi + Query Providers)
│
├─ Onboarding (First-time setup)
│  ├─ Welcome Screen
│  └─ Privacy Mode Selection
│
└─ Dashboard (Main App)
   ├─ Header
   │  ├─ App Title
   │  └─ Streak Counter
   │
   ├─ Tab Navigation
   │  ├─ Daily Log Tab
   │  └─ Trends Tab
   │
   ├─ MoodLogForm (Log Tab)
   │  ├─ Emoji Picker
   │  ├─ Text Input (140 chars)
   │  ├─ Voice Recorder
   │  │  ├─ Record Button
   │  │  ├─ Stop Button
   │  │  └─ Audio Player
   │  └─ Submit Button
   │
   ├─ TrendsView (Trends Tab)
   │  ├─ Stats Cards
   │  │  ├─ Most Frequent Emoji
   │  │  └─ Average Mood Score
   │  ├─ Recharts Line Graph
   │  └─ Share Button
   │
   ├─ TipModal (Overlay)
   │  ├─ Tip Amount Selector
   │  │  ├─ Preset Buttons ($0.01, $0.02, $0.05)
   │  │  └─ Custom Amount Input
   │  ├─ Skip Button
   │  ├─ Tip Button
   │  └─ Success Screen
   │
   └─ Confetti (Celebration)
```

## Data Flow

### Mood Logging Flow
```
User selects emoji
      ↓
User adds text note (optional)
      ↓
User records voice (optional)
      ↓
User clicks Submit
      ↓
Create MoodEntry object
      ↓
Encrypt entry data (CryptoJS)
      ↓
Save to localStorage
      ↓
Show confetti animation (2s)
      ↓
Show TipModal
      ↓
User tips or skips
      ↓
If tip: Wagmi transaction
      ↓
Back to Dashboard
```

### Tipping Flow
```
User clicks Tip
      ↓
Select amount (preset or custom)
      ↓
useTip hook called
      ↓
Wagmi useWriteContract
      ↓
User approves in wallet
      ↓
Transaction submitted to Base
      ↓
useWaitForTransactionReceipt
      ↓
Confirmation received
      ↓
Show success screen
      ↓
Update local tip count
```

### Streak Calculation Flow
```
getMoodEntries() from storage
      ↓
Sort by timestamp (newest first)
      ↓
Get most recent entry date
      ↓
Iterate through entries
      ↓
Check if consecutive days
      ↓
Increment streak counter
      ↓
Break on non-consecutive day
      ↓
Return streak count
      ↓
If streak >= 7: Trigger NFT mint
```

### Trends Visualization Flow
```
Load last 30 entries
      ↓
Map emoji to mood score (1-7)
      ↓
Format dates for X-axis
      ↓
Calculate statistics
  ├─ Average mood
  ├─ Most frequent emoji
  └─ Trend direction
      ↓
Render Recharts LineChart
      ↓
User clicks Share
      ↓
Generate summary text
      ↓
Copy to clipboard / Open Farcaster cast
```

## Storage Schema

### LocalStorage Keys
```
moodbloom_entries       → Encrypted array of MoodEntry[]
moodbloom_settings      → UserSettings object (JSON)
moodbloom_offline_queue → Pending actions (JSON array)
```

### MoodEntry Structure
```typescript
{
  id: string              // Unique identifier
  emoji: string           // Selected mood emoji
  text?: string           // Optional note (max 140 chars)
  voiceNote?: Blob        // Optional audio recording
  timestamp: number       // Unix timestamp
  isAnonymous: boolean    // Privacy flag
}
```

### UserSettings Structure
```typescript
{
  privacyMode: 'solo' | 'friends-only'
  notificationsEnabled: boolean
  timezone: string        // e.g., 'America/New_York'
}
```

## Network Architecture

### Client Side (Browser)
```
┌─────────────────────────────────────┐
│         React Application           │
│  ┌──────────────────────────────┐  │
│  │    Wagmi Provider            │  │
│  │  ┌────────────────────────┐  │  │
│  │  │  React Query Client    │  │  │
│  │  │  ┌──────────────────┐  │  │  │
│  │  │  │  Components      │  │  │  │
│  │  │  └──────────────────┘  │  │  │
│  │  └────────────────────────┘  │  │
│  └──────────────────────────────┘  │
└─────────────────────────────────────┘
           │            │
           │            │
    ┌──────┴──┐    ┌────┴─────┐
    │LocalStorage  │ IndexedDB│
    └─────────┘    └──────────┘
```

### Blockchain Interactions
```
MoodBloom App
      │
      ├─── Wagmi ───→ Viem ───→ JSON-RPC
      │                             ↓
      │                        Base Network
      │                             ↓
      ├─── USDC Transfers ─────→ USDC Contract
      │                          (0x833589...)
      │
      └─── NFT Minting ────────→ Streak NFT Contract
                                  (TBD)
```

### Farcaster Integration
```
MoodBloom
    │
    ├─── Frame Manifest ──→ /.well-known/farcaster.json
    │
    ├─── SDK (Future) ────→ @farcaster/frame-sdk
    │                          │
    │                          ├─ User Context
    │                          ├─ Notifications
    │                          └─ Cast Actions
    │
    └─── Wallet Connect ──→ Farcaster Wallet
                               (via Wagmi)
```

## Security Layers

```
User Data
    ↓
┌─────────────────────┐
│  AES Encryption     │  ← CryptoJS
└─────────────────────┘
    ↓
┌─────────────────────┐
│  LocalStorage       │  ← Browser
└─────────────────────┘
    ↓
┌─────────────────────┐
│  Browser Security   │  ← HTTPS, CSP
└─────────────────────┘
```

```
Wallet Transactions
    ↓
┌─────────────────────┐
│  User Approval      │  ← MetaMask/Wallet
└─────────────────────┘
    ↓
┌─────────────────────┐
│  Wagmi Hooks        │  ← Type-safe
└─────────────────────┘
    ↓
┌─────────────────────┐
│  Viem               │  ← Transaction validation
└─────────────────────┘
    ↓
┌─────────────────────┐
│  Base Network       │  ← Blockchain finality
└─────────────────────┘
```

## Deployment Pipeline

```
Local Development
      ↓
   Git Commit
      ↓
   Git Push
      ↓
Vercel Build
   ├─ npm install
   ├─ tsc (TypeScript compile)
   ├─ vite build
   └─ Output to dist/
      ↓
Vercel Deploy
   ├─ Static files → CDN
   ├─ Environment variables
   └─ Custom domain (optional)
      ↓
Production URL
   ├─ https://moodbloom.vercel.app
   └─ Custom domain (if configured)
      ↓
Farcaster Registration
   └─ Mini App manifest validation
```

## Technology Stack Diagram

```
┌─────────────────────────────────────────────────────────┐
│                     USER INTERFACE                      │
│                                                         │
│  React 18  │  TypeScript  │  Tailwind CSS  │ Vite     │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│                    STATE MANAGEMENT                     │
│                                                         │
│  React Hooks  │  Wagmi  │  React Query  │  Zustand*   │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│                   DATA & BLOCKCHAIN                     │
│                                                         │
│  Viem  │  LocalStorage  │  CryptoJS  │  Web Audio API │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│                  EXTERNAL SERVICES                      │
│                                                         │
│  Base Network  │  Farcaster  │  USDC  │  Vercel       │
└─────────────────────────────────────────────────────────┘

* Zustand not included but recommended for global state
```

## File Size Estimates

```
Component                Size (KB)    Lazy Load?
─────────────────────────────────────────────────
React + ReactDOM         130          No (core)
Wagmi + Viem            80           No (core)
React Query             30           No (core)
Tailwind (purged)       15           No (core)
Recharts                120          Yes
Emoji Picker            90           Yes
CryptoJS                40           No
Confetti                25           Yes
Custom Code             50           No
─────────────────────────────────────────────────
Total (initial)         ~345 KB
Total (with lazy)       ~580 KB
```

## Performance Optimization Strategies

```
Build Time
   ├─ Code splitting (Vite automatic)
   ├─ Tree shaking (Vite + Rollup)
   ├─ Minification (Terser)
   └─ CSS purging (Tailwind)

Runtime
   ├─ React.memo for expensive components
   ├─ useMemo for calculations
   ├─ useCallback for event handlers
   └─ Virtual scrolling (if >100 entries)

Loading
   ├─ Lazy load Recharts
   ├─ Lazy load Emoji Picker
   ├─ Preload critical assets
   └─ Service Worker (future)

Caching
   ├─ Vercel Edge CDN
   ├─ Browser cache (assets)
   └─ LocalStorage (data)
```

---

**Legend:**
- `→` Data flow
- `↓` Sequential flow
- `├─` Branch/Option
- `└─` Final branch/Option
