# 🚀 QUICK START - 5 Minutes Setup

## What's New?

✅ Firebase backend integrated
✅ Contact form saves to database
✅ Order form with product selection
✅ Dynamic reviews from Firestore
✅ Review submission form
✅ Toast notifications
✅ Smooth Framer Motion animations
✅ Loading states everywhere

## Setup Firebase (5 minutes)

### 1. Create Firebase Project
- Go to https://console.firebase.google.com
- Click "Add Project" → Name it → Create

### 2. Enable Firestore
- Build → Firestore Database → Create Database
- Start in **test mode** → Enable

### 3. Get Config
- Project Settings (⚙️) → Your apps → Web (</>) 
- Copy the config values

### 4. Add to .env.local
Replace values in `.env.local`:
```
NEXT_PUBLIC_FIREBASE_API_KEY=your_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 5. Restart Server
```bash
npm run dev
```

## Test It

1. Open http://localhost:3000
2. Scroll to Contact section → Submit form
3. Click "Order" on any product card
4. Submit a review at bottom
5. Check Firebase Console → Firestore to see data!

## View Data

Firebase Console → Firestore Database → Collections:
- `orders` - Customer orders
- `inquiries` - Contact form submissions  
- `reviews` - Customer reviews

## Approve Reviews

Reviews need approval to show on site:
1. Firestore → `reviews` collection
2. Click a review document
3. Change `approved: false` to `approved: true`
4. Save

## Deploy to Vercel

```bash
vercel
```

Add environment variables in Vercel dashboard.

Done! 🎉
