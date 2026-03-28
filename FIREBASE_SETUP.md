# Shree Mam - Firebase Setup Guide

## 🔥 Firebase Configuration

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Add Project"
3. Name it "shree-mam" (or your choice)
4. Disable Google Analytics (optional)
5. Click "Create Project"

### Step 2: Enable Firestore Database

1. In Firebase Console, go to **Build** → **Firestore Database**
2. Click "Create Database"
3. Choose **Start in test mode** (for development)
4. Select location closest to you (e.g., asia-south1 for India)
5. Click "Enable"

### Step 3: Enable Authentication (for Admin Panel)

1. Go to **Build** → **Authentication**
2. Click "Get Started"
3. Enable **Email/Password** sign-in method
4. Click "Save"

### Step 4: Get Firebase Config

1. Go to **Project Settings** (gear icon)
2. Scroll down to "Your apps"
3. Click the **Web** icon `</>`
4. Register app with nickname "shree-mam-web"
5. Copy the `firebaseConfig` object

### Step 5: Add Config to Project

1. Open `.env.local` file in your project
2. Replace the placeholder values with your Firebase config:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
```

### Step 6: Set Up Firestore Security Rules

1. Go to **Firestore Database** → **Rules**
2. Replace with these rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow anyone to read approved reviews
    match /reviews/{reviewId} {
      allow read: if resource.data.approved == true;
      allow create: if request.auth == null; // Anyone can submit
      allow update, delete: if request.auth != null; // Only authenticated users
    }
    
    // Allow anyone to create orders and inquiries
    match /orders/{orderId} {
      allow create: if true;
      allow read, update, delete: if request.auth != null;
    }
    
    match /inquiries/{inquiryId} {
      allow create: if true;
      allow read, update, delete: if request.auth != null;
    }
  }
}
```

3. Click "Publish"

### Step 7: Create Admin User

1. Go to **Authentication** → **Users**
2. Click "Add User"
3. Enter email: `admin@shreemam.com` (or your choice)
4. Enter password: Create a strong password
5. Click "Add User"

### Step 8: Test the Setup

1. Restart your development server:
   ```bash
   npm run dev
   ```

2. Open http://localhost:3000
3. Try submitting:
   - Contact form
   - Order form
   - Review form

4. Check Firebase Console → Firestore Database to see the data

## 📊 Firestore Collections Structure

### `orders`
```javascript
{
  name: string,
  phone: string,
  product: string,
  quantity: string,
  notes: string,
  timestamp: timestamp,
  status: 'pending' | 'confirmed' | 'completed'
}
```

### `inquiries`
```javascript
{
  name: string,
  phone: string,
  message: string,
  timestamp: timestamp,
  status: 'new' | 'contacted' | 'resolved'
}
```

### `reviews`
```javascript
{
  name: string,
  message: string,
  rating: number (1-5),
  timestamp: timestamp,
  approved: boolean
}
```

## 🎯 Next Steps

1. **Approve Reviews**: Go to Firestore → `reviews` collection → Edit documents → Set `approved: true`
2. **View Orders**: Check `orders` collection for customer orders
3. **Build Admin Panel**: Create a protected admin dashboard (coming soon)
4. **Deploy**: Deploy to Vercel with environment variables

## 🚀 Deployment

When deploying to Vercel:

1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add all `NEXT_PUBLIC_FIREBASE_*` variables
3. Redeploy

## 🔒 Security Notes

- Never commit `.env.local` to Git (already in .gitignore)
- Use Firebase Security Rules to protect data
- For production, switch Firestore to **production mode** with proper rules
- Enable App Check for additional security

## 📱 Features Implemented

✅ Contact Form with Firebase
✅ Order Form with Product Selection
✅ Dynamic Reviews from Firestore
✅ Review Submission Form
✅ Toast Notifications
✅ Framer Motion Animations
✅ Loading States
✅ Error Handling

## 🆘 Troubleshooting

**Error: Firebase not initialized**
- Check if `.env.local` exists and has correct values
- Restart dev server after adding env variables

**Error: Permission denied**
- Check Firestore Security Rules
- Make sure rules are published

**Reviews not showing**
- Check if reviews have `approved: true` in Firestore
- Open browser console for errors

## 📞 Support

For issues, check:
- Firebase Console → Firestore → Data
- Browser Console (F12) for errors
- Network tab for failed requests
