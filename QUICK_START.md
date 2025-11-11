# 🚀 Quick Start - BlockGen Setup

Your Firebase config is already set! Follow these steps to complete setup and deploy.

## ✅ Completed
- [x] Firebase project created (blockgen-45505)
- [x] `.env.local` configured with Firebase credentials
- [x] Project structure ready

## 🔧 Required Setup Steps

### 1. Enable Firebase Services (5 minutes)

Go to [Firebase Console](https://console.firebase.google.com/project/blockgen-45505)

**Authentication:**
1. Navigate to Authentication → Get Started
2. Click "Sign-in method" tab
3. Enable **Google** provider
4. Save configuration

**Firestore Database:**
1. Navigate to Firestore Database → Create Database
2. Choose "Start in production mode"
3. Select location (e.g., us-central)
4. Click "Enable"

**Storage:**
1. Navigate to Storage → Get Started
2. Choose "Start in production mode"
3. Click "Done"

**App Check:**
1. Navigate to App Check → Get Started
2. Register your app
3. Add reCAPTCHA v3 provider
4. Get site key from [Google reCAPTCHA Admin](https://www.google.com/recaptcha/admin)
5. Create new site with reCAPTCHA v3
6. Add domains: `localhost`, `blockgen-45505.firebaseapp.com`
7. Copy **site key** and update in `.env.local`:
   ```
   NEXT_PUBLIC_APP_CHECK_KEY=6Lc...your-key-here
   ```

### 2. Deploy Firebase Rules (2 minutes)

```bash
# Install Firebase CLI (if not installed)
npm install -g firebase-tools

# Login to Firebase
firebase login

# Deploy security rules
firebase deploy --only firestore:rules,storage:rules
```

Expected output:
```
✔ Deploy complete!
```

### 3. Get OpenRouter API Key (3 minutes)

1. Go to [OpenRouter.ai](https://openrouter.ai)
2. Sign up or log in
3. Navigate to Keys section
4. Create new API key
5. Copy key and update in `.env.local`:
   ```
   OPENROUTER_API_KEY=sk-or-v1-xxxxx
   ```

### 4. Test Locally (1 minute)

```bash
# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

**Test checklist:**
- [ ] Page loads with logo and design
- [ ] Can drag-and-drop images
- [ ] Google sign-in works
- [ ] Settings page shows profile after sign-in

### 5. Deploy to Netlify (10 minutes)

**Option A: Via GitHub (Recommended)**

```bash
# Push to GitHub
git add .
git commit -m "Initial deployment with Firebase config"
git push origin main
```

Then:
1. Go to [Netlify](https://app.netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect GitHub → Select `blockgen` repo
4. Configure:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. Add environment variables (copy from `.env.local`)
6. Click "Deploy site"

**Option B: Via Netlify CLI**

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify init
netlify deploy --prod
```

### 6. Post-Deployment (5 minutes)

1. **Update Firebase Authorized Domains**
   - Go to Firebase Console → Authentication → Settings → Authorized domains
   - Add your Netlify domain (e.g., `your-app-123.netlify.app`)

2. **Update App Check Domains**
   - Go to Firebase Console → App Check
   - Add your Netlify domain to allowed domains

3. **Test Production**
   - Visit your Netlify URL
   - Test sign-in, upload, and navigation

## 🎉 You're Done!

Your BlockGen app is now live and ready to use!

### Netlify Environment Variables to Add

Copy these from your `.env.local`:

```
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyDYLnTM9n1ZsM_TYNskQKE7frcykuQaJ4U
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=blockgen-45505.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=blockgen-45505
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=blockgen-45505.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=455836525909
NEXT_PUBLIC_FIREBASE_APP_ID=1:455836525909:web:1884942ddb94426c177bdc
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-PB2QVRVKPF
NEXT_PUBLIC_APP_CHECK_KEY=<your-recaptcha-key>
OPENROUTER_API_KEY=<your-openrouter-key>
```

## 📚 Next Steps

- [ ] Test full upload-to-AI workflow
- [ ] Monitor Firebase Console for usage
- [ ] Check Netlify Function logs
- [ ] Set up custom domain (optional)
- [ ] Add more features from roadmap

## 🆘 Troubleshooting

**Issue: "Firebase auth/invalid-api-key"**
- Verify environment variables are set correctly in Netlify

**Issue: Sign-in popup blocked**
- Add Netlify domain to Firebase authorized domains
- Check browser popup settings

**Issue: Build fails**
- Clear Netlify build cache and retry
- Check build logs for specific errors

**Issue: Functions not working**
- Verify `OPENROUTER_API_KEY` is set in Netlify
- Check function logs in Netlify dashboard

## 📞 Support

Need help? Check:
- `README.md` - Full documentation
- `DEPLOYMENT.md` - Detailed deployment guide
- GitHub Issues - Report bugs or ask questions
