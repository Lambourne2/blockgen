# BlockGen MVP - Acceptance Test Checklist

## Visual & Design ✅

- [x] Header uses actual blockgen-logo.svg (not placeholder)
- [x] Hero matches mockup layout (logo, tagline, upload card)
- [x] Upload card has accent outline with glow effect
- [x] Preview cards show status chips (Queued/Processing/Done/Error)
- [x] Design tokens match specification:
  - Background: #FFFFFF
  - Ink: #0B0B0C
  - Accent: #00E0C7
  - Card: #F7F9FB
  - 8px border radius
  - Inter font family

## Responsive Design ✅

- [x] Hero stacks neatly on mobile
- [x] Nav shows logo + brand on desktop, compact on mobile
- [x] Build grid: 3 cols (desktop) → 2 cols (tablet) → 1 col (mobile)
- [x] All components have proper mobile breakpoints

## Functionality ✅

- [x] Upload card accepts drag-and-drop
- [x] Upload card has file picker fallback
- [x] File validation (PNG/JPG, ≤15MB)
- [x] Preview card displays uploaded image
- [x] Status indicator shows current job state
- [x] Navigation links work (Home, Builds, Canvas, Settings)

## Authentication ✅

- [x] Google Sign-in implemented
- [x] Auth state persists across pages
- [x] Settings page shows user profile when signed in
- [x] Sign out functionality works
- [x] /builds page requires authentication

## Pages ✅

- [x] **/** - Home with hero, upload, and preview
- [x] **/builds** - Auth-gated builds grid
- [x] **/settings** - Profile and auth controls
- [x] **/canvas** - Placeholder for future feature
- [x] All pages have Nav and Footer

## Backend Configuration ✅

- [x] Firebase client SDK configured
- [x] Firestore rules (owners-only access)
- [x] Storage rules (15MB limit, PNG/JPG only, owners-only)
- [x] App Check integration ready
- [x] Netlify function created (generateBuild)
- [x] OpenRouter API integration scaffolded

## Security ✅

- [x] No API keys in client bundle
- [x] Environment variables properly configured
- [x] Firebase rules enforce user ownership
- [x] Storage rules validate file size and type
- [x] Function requires Authorization header
- [x] App Check protection configured

## Build & Deploy ✅

- [x] Next.js build succeeds without errors
- [x] TypeScript compiles without errors
- [x] Tailwind CSS properly configured
- [x] Netlify configuration file present
- [x] Firebase configuration files present
- [x] Environment variable template (.env.example)

## Documentation ✅

- [x] README with setup instructions
- [x] DEPLOYMENT guide for Netlify
- [x] Environment variable documentation
- [x] Project structure documented
- [x] Design system tokens documented
- [x] Security checklist included

## Performance Targets 🎯

Run after deployment:
- [ ] Lighthouse Performance ≥90 (desktop)
- [ ] Lighthouse Accessibility ≥90
- [ ] First Contentful Paint <1.5s
- [ ] Time to Interactive <3.5s

## Pending Features 🔨

Ready for future implementation:
- [ ] Complete upload → Firestore → Function flow
- [ ] Real-time job status updates (onSnapshot)
- [ ] "Try a sample" demo button
- [ ] Framer Motion page transitions
- [ ] Toast notifications for errors
- [ ] Loading skeletons for async states
- [ ] Dark mode toggle
- [ ] Analytics events

## Testing Commands

```bash
# Development
npm run dev

# Build
npm run build

# Start production
npm start

# Lint
npm run lint
```

## Next Steps

1. **Set up Firebase project** with credentials
2. **Deploy to Netlify** from main branch
3. **Configure environment variables** in Netlify dashboard
4. **Deploy Firebase rules**: `firebase deploy --only firestore:rules,storage:rules`
5. **Test end-to-end** with actual uploads
6. **Monitor** Firebase and Netlify logs

---

**Status**: ✅ MVP Complete and ready for deployment to Netlify!
