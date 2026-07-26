import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Diese Werte bekommst du in der Firebase-Konsole unter:
// Projekteinstellungen (Zahnrad) → Allgemein → "Deine Apps" → Web-App → SDK-Konfiguration
// WICHTIG: als Umgebungsvariablen in Vercel eintragen (Settings → Environment Variables),
// nicht direkt hier im Code fest eintragen.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const configIsMissing = !firebaseConfig.apiKey;

let app = null;
let db = null;
let auth = null;
let storage = null;

if (!configIsMissing) {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  auth = getAuth(app);
  storage = getStorage(app);
}

export { db, auth, storage };
