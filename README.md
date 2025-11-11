# BlockGen - From Screenshot to Structure

AI-powered Minecraft build generator that transforms screenshots into detailed structure descriptions.

## Features

- 🎨 **Upload Screenshots** - Drag-and-drop or file picker for Minecraft screenshots
- 🤖 **AI Analysis** - Powered by Claude 3.5 Sonnet via OpenRouter
- 🔥 **Firebase Backend** - Secure authentication, storage, and realtime updates
- 📱 **Responsive Design** - Pixel-perfect mobile and desktop experience
- 🎭 **Status Tracking** - Real-time job status (queued, processing, done, error)
- 🔐 **App Check** - reCAPTCHA v3 protection for security

## Tech Stack

### Frontend
- **Next.js 15** (App Router)
- **React 18** with TypeScript
- **TailwindCSS** for styling
- **shadcn/ui** components
- **Framer Motion** for animations
- **Lucide React** for icons

### Backend
- **Firebase Auth** (Google Sign-in)
- **Firestore** (job storage)
- **Firebase Storage** (screenshot uploads)
- **Netlify Functions** (serverless OpenRouter proxy)

### Deployment
- **Netlify** (web hosting + serverless functions)
- **Firebase** (backend services)

## Local Development

### Prerequisites
- Node.js 20+ and npm 10+
- Firebase project ([create one here](https://console.firebase.google.com))
- OpenRouter API key ([get one here](https://openrouter.ai))
- reCAPTCHA v3 site key ([get one here](https://www.google.com/recaptcha/admin))

### Setup

1. **Clone the repository**
```bash
git clone https://github.com/Lambourne2/blockgen.git
cd blockgen
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**

Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your Firebase and OpenRouter credentials:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_APP_CHECK_KEY=your_recaptcha_site_key
OPENROUTER_API_KEY=your_openrouter_key
```

4. **Deploy Firebase rules**
```bash
# Install Firebase CLI if not already installed
npm install -g firebase-tools

# Login to Firebase
firebase login

# Deploy Firestore and Storage rules
firebase deploy --only firestore:rules,storage:rules
```

5. **Run development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app.

### Using Firebase Emulators (Optional)

For local development without hitting Firebase services:

```bash
# Start emulators
firebase emulators:start

# In another terminal, run Next.js
npm run dev
```

Update `lib/firebase.ts` to use emulators when running locally.

## Deployment to Netlify

### One-Click Deploy

Click the button below to deploy to Netlify:

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/Lambourne2/blockgen)

### Manual Deploy from Main Branch

1. **Connect to Netlify**
   - Go to [Netlify](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub repository
   - Select the `main` branch

2. **Configure build settings**
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Functions directory: `netlify/functions`

3. **Add environment variables** in Netlify dashboard:
   - All `NEXT_PUBLIC_*` variables from `.env.local`
   - `OPENROUTER_API_KEY` for serverless functions

4. **Enable Next.js plugin**
   - Netlify will automatically detect and use `@netlify/plugin-nextjs`

5. **Deploy**
   - Push to `main` branch
   - Netlify automatically builds and deploys

### Post-Deployment

1. Update Firebase Auth authorized domains:
   - Go to Firebase Console → Authentication → Settings → Authorized domains
   - Add your Netlify domain (e.g., `your-app.netlify.app`)

2. Update App Check:
   - Add your Netlify domain to App Check allowed domains

## Project Structure

```
blockgen/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page (hero + upload)
│   ├── builds/            # My Builds page (auth-gated)
│   ├── settings/          # Settings page (auth + profile)
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/                # shadcn/ui components
│   ├── Nav.tsx            # Navigation header
│   ├── Footer.tsx         # Footer
│   ├── Hero.tsx           # Hero section
│   ├── UploadCard.tsx     # Drag-and-drop upload
│   ├── PreviewCard.tsx    # Image preview with status
│   └── JobGrid.tsx        # Build grid display
├── lib/                   # Utilities and config
│   ├── firebase.ts        # Firebase initialization
│   ├── auth.ts            # Auth helpers
│   ├── utils.ts           # Utility functions
│   └── hooks/             # Custom React hooks
├── netlify/               # Netlify serverless functions
│   └── functions/
│       └── generateBuild.ts  # OpenRouter proxy
├── public/                # Static assets
│   └── brand/             # Logo and branding
├── firebase.json          # Firebase configuration
├── firestore.rules        # Firestore security rules
├── storage.rules          # Storage security rules
└── netlify.toml           # Netlify configuration
```

## Design System

### Colors
- **Background**: `#FFFFFF`
- **Ink**: `#0B0B0C` (primary text)
- **Ink Muted**: `#6B7280` (secondary text)
- **Accent**: `#00E0C7` (cyan/teal)
- **Card**: `#F7F9FB` (light gray background)

### Typography
- **Font**: Inter (via next/font/google)
- **Weights**: 400 (body), 500/600 (headings)

### Spacing
- 8pt scale (8, 16, 24, 32, 40, 48...)
- Max content width: 1200px

### Effects
- Border radius: 8px (buttons/cards)
- Accent glow: 1px outline + 12px shadow on hover/focus

## Security

- ✅ Firestore rules enforce user ownership
- ✅ Storage rules limit file size (15MB) and type (PNG/JPG)
- ✅ App Check protects Storage and Functions
- ✅ ID token verification in serverless functions
- ✅ No API keys in client bundle

## Firebase Collections

### `jobs/{jobId}`
```typescript
{
  userId: string;
  prompt: string;
  screenshotPath: string;
  status: "queued" | "processing" | "done" | "error";
  result: any;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

## Roadmap

- [ ] Real-time job status updates (onSnapshot)
- [ ] Full upload-to-Firestore-to-function flow
- [ ] "Try a sample" demo mode
- [ ] Framer Motion page transitions
- [ ] Dark mode toggle
- [ ] Export builds as .schematic files
- [ ] Analytics integration

## License

ISC

## Support

For issues or questions, please [open an issue](https://github.com/Lambourne2/blockgen/issues) on GitHub.