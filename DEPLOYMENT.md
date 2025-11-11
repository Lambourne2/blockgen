# Deployment Guide - BlockGen

This guide walks you through deploying BlockGen to Netlify from the `main` branch.

## Pre-Deployment Checklist

### 1. Firebase Project Setup

- [ ] Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
- [ ] Enable **Authentication** → Google Sign-in provider
- [ ] Create **Firestore Database** (start in production mode)
- [ ] Create **Storage** bucket
- [ ] Enable **App Check** with reCAPTCHA v3

### 2. Get API Keys

- [ ] **Firebase Config**: Go to Project Settings → General → Your apps → Web app
  - Copy all config values (apiKey, authDomain, etc.)
  
- [ ] **OpenRouter API Key**: Sign up at [openrouter.ai](https://openrouter.ai)
  - Navigate to Keys section and create new API key
  
- [ ] **reCAPTCHA v3 Site Key**: Visit [google.com/recaptcha/admin](https://www.google.com/recaptcha/admin)
  - Create new site with reCAPTCHA v3
  - Add your domain (e.g., `your-app.netlify.app`)
  - Copy the site key

## Netlify Deployment Steps

### Option 1: Deploy via GitHub (Recommended)

1. **Push to GitHub**
```bash
git add .
git commit -m "Initial commit - BlockGen MVP"
git push origin main
```

2. **Connect to Netlify**
   - Go to [app.netlify.com](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub and authorize Netlify
   - Select your `blockgen` repository

3. **Configure Build Settings**
   ```
   Base directory: (leave empty)
   Build command: npm run build
   Publish directory: .next
   Functions directory: netlify/functions
   ```

4. **Add Environment Variables**
   
   Go to Site settings → Build & deploy → Environment variables, add:
   
   ```
   NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_firebase_app_id
   NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
   NEXT_PUBLIC_APP_CHECK_KEY=your_recaptcha_site_key
   OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxx
   ```

5. **Deploy**
   - Click "Deploy site"
   - Wait for build to complete (~2-3 minutes)
   - Your site will be live at `https://random-name-123.netlify.app`

### Option 2: Deploy via Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize site
netlify init

# Deploy
netlify deploy --prod
```

## Post-Deployment Configuration

### 1. Update Firebase Settings

**Authentication → Authorized Domains**
- Add your Netlify domain: `your-app.netlify.app`

**App Check → Manage**
- Add your Netlify domain to allowed domains

### 2. Deploy Firebase Rules

```bash
# From your project root
firebase login
firebase use your-project-id
firebase deploy --only firestore:rules,storage:rules
```

### 3. Test the Deployment

Visit your Netlify URL and test:
- [ ] Homepage loads correctly with logo and design
- [ ] Navigation links work
- [ ] Upload card accepts drag-and-drop
- [ ] Sign in with Google works
- [ ] Settings page shows user info after sign-in
- [ ] Responsive design works on mobile

### 4. Custom Domain (Optional)

1. Go to Netlify Site settings → Domain management
2. Click "Add custom domain"
3. Follow DNS configuration instructions
4. Update Firebase authorized domains with your custom domain

## Continuous Deployment

Once connected to GitHub, Netlify automatically deploys on every push to `main`:

```bash
git add .
git commit -m "Update feature"
git push origin main
# Netlify automatically builds and deploys
```

## Monitoring

### Check Build Logs
- Netlify Dashboard → Deploys → Click on deploy → View logs

### Check Function Logs
- Netlify Dashboard → Functions → Select `generateBuild` → View logs

### Firebase Console
- Monitor Auth users
- Check Firestore data
- View Storage usage

## Troubleshooting

### Build Fails

**Error: "Firebase auth/invalid-api-key"**
- Verify all `NEXT_PUBLIC_FIREBASE_*` variables are set in Netlify
- Check for typos in environment variable names

**Error: "Module not found"**
- Clear build cache: Site settings → Build & deploy → Clear cache and retry

### Function Errors

**Error: "OpenRouter API error"**
- Verify `OPENROUTER_API_KEY` is set correctly
- Check OpenRouter account has credits

**Error: "Unauthorized"**
- Ensure Firebase ID token is being sent in Authorization header
- Check App Check is properly configured

### Authentication Issues

**Sign-in popup blocked**
- Add Netlify domain to Firebase authorized domains
- Check browser popup blocker settings

## Performance Optimization

### After Initial Deploy

1. **Enable Netlify Instant Rollback**
   - Site settings → Build & deploy → Deploy contexts

2. **Set up Deploy Notifications**
   - Site settings → Build & deploy → Deploy notifications
   - Add Slack/email notifications

3. **Monitor Lighthouse Scores**
   ```bash
   npx lighthouse https://your-app.netlify.app --view
   ```
   Target: Performance ≥90, Accessibility ≥90

## Security Checklist

- [ ] All API keys set as environment variables (not in code)
- [ ] Firebase rules deployed and tested
- [ ] App Check enabled and configured
- [ ] HTTPS enforced (automatic with Netlify)
- [ ] Security headers configured in `netlify.toml`

## Support

If you encounter issues:
1. Check [Netlify docs](https://docs.netlify.com)
2. Check [Firebase docs](https://firebase.google.com/docs)
3. Review build logs in Netlify dashboard
4. Open issue on GitHub repository

---

**Next Steps**: After successful deployment, test the full upload → AI analysis workflow and monitor usage in Firebase and OpenRouter dashboards.
