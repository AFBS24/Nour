import { initializeApp, getApps, getApp } from 'firebase/app';
import { initializeAuth, inMemoryPersistence, getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDsk0nHmYXsoAVbhyhPcfgoeXcqWY8EZzg",
  authDomain: "nour-4e98d.firebaseapp.com",
  projectId: "nour-4e98d",
  storageBucket: "nour-4e98d.firebasestorage.app",
  messagingSenderId: "862549692614",
  appId: "1:862549692614:web:d9713333373836f99f87c7"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export let auth: Auth;
try {
  auth = initializeAuth(app, { persistence: inMemoryPersistence });
} catch (e: any) {
  auth = getAuth(app);
}

export const db: Firestore = getFirestore(app);
export default app;
