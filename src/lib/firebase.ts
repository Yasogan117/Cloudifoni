// Firebase client SDK — Cloudifoni web app.
// NOTE: A Firebase web config is a public client identifier by design;
// real security comes from your Firestore security rules (and optionally App Check).
import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getFirestore, type Firestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyACBQQFPgZ-iMShJ7pXpMD7zYI44oqEzXU",
  authDomain: "clodifoni.firebaseapp.com",
  projectId: "clodifoni",
  storageBucket: "clodifoni.firebasestorage.app",
  messagingSenderId: "131600698366",
  appId: "1:131600698366:web:e7ab9d512b68d5b3d70eaf",
  measurementId: "G-YDL9J4GPK1",
};

let cachedFirestore: Firestore | null = null;

function getFirebaseApp(): FirebaseApp | null {
  if (typeof window === "undefined") return null; // never initialise on the server
  try {
    return getApps().length ? getApp() : initializeApp(firebaseConfig);
  } catch (e) {
    console.error("[firebase] app init failed:", e);
    return null;
  }
}

/** Lazy, browser-only Firestore instance. Returns null during SSR or on init failure. */
export function getFirebaseFirestore(): Firestore | null {
  if (cachedFirestore) return cachedFirestore;
  const app = getFirebaseApp();
  if (!app) return null;
  try {
    cachedFirestore = getFirestore(app);
    return cachedFirestore;
  } catch (e) {
    console.error("[firebase] firestore init failed:", e);
    return null;
  }
}

/** Fire-and-forget Google Analytics init (safe in browsers, skipped on server). */
export function initFirebaseAnalytics(): void {
  if (typeof window === "undefined") return;
  void isSupported()
    .then((supported) => {
      if (!supported) return;
      const app = getFirebaseApp();
      if (app) getAnalytics(app);
    })
    .catch((e) => console.error("[firebase] analytics init failed:", e));
}
