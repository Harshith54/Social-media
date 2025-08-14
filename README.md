# Social Media App — React + Firebase + Bootstrap (Vite)

A minimal, production-ready starter for a social feed with **Google Sign-in**, **real-time posts**, and **likes** using **Firebase Authentication** and **Cloud Firestore**.

## ✨ Features
- Google Authentication (Firebase Auth)
- Create text posts with optional image URL
- Real-time feed (Firestore onSnapshot)
- Like posts (atomic increment)
- Bootstrap UI

## 🧰 Tech
- React 18, Vite
- Bootstrap 5 (CDN)
- Firebase v9+ modular SDK (Auth + Firestore)

## 🚀 Setup
1. **Create Firebase Project** → Enable **Authentication (Google)** and **Cloud Firestore** (production or test).
2. Copy your Firebase config and create a `.env` file in project root:

```
VITE_FIREBASE_API_KEY=xxxxx
VITE_FIREBASE_AUTH_DOMAIN=xxxxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=xxxxxx
VITE_FIREBASE_APP_ID=1:xxxxxx:web:xxxxxx
```

3. Install & run:
```bash
npm install
npm run dev
```

## 🔒 Suggested Firestore Rules (basic)
> Adjust as per your needs; start in test mode for quick tryout.

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /posts/{postId} {
      allow read: if true;
      allow create: if request.auth != null
        && request.resource.data.text is string
        && request.resource.data.text.size() > 0
        && request.resource.data.createdAt == request.time;
      allow update: if request.auth != null && request.auth.uid == resource.data.uid;
    }
  }
}
```

## 📂 Structure
```
src/
  App.jsx
  firebase.js
  dayjs-lite.js
  components/
    NavBar.jsx
    PostComposer.jsx
    PostCard.jsx
index.html
vite.config.js
```

## 📝 Notes
- Image uploads use URL field for simplicity. You can extend with Firebase Storage.
- For E2E deploy, run `npm run build` and host `dist/` on Vercel/Netlify.
