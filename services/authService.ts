import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, sendPasswordResetEmail, updateProfile, onAuthStateChanged, User } from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './firebase';

export const authService = {
  async register(email: string, password: string, displayName: string) {
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(user, { displayName });
    await setDoc(doc(db, 'users', user.uid), { displayName, email, isPremium: false, createdAt: serverTimestamp() });
    return user;
  },
  async login(email: string, password: string) {
    const { user } = await signInWithEmailAndPassword(auth, email, password);
    return user;
  },
  async logout() { await signOut(auth); },
  async resetPassword(email: string) { await sendPasswordResetEmail(auth, email); },
  async getUserProfile(uid: string) {
    const snap = await getDoc(doc(db, 'users', uid));
    return snap.exists() ? snap.data() : null;
  },
  onAuthChange(callback: (user: User | null) => void) { return onAuthStateChanged(auth, callback); },
  getCurrentUser() { return auth.currentUser; },
};
