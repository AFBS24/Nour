import { create } from 'zustand';
import { db } from '../services/firebase';
import { doc, setDoc, serverTimestamp, increment } from 'firebase/firestore';
import { format } from 'date-fns';

let _count = 0;

interface State {
  count: number; target: number; dhikrType: string; streak: number;
  load: (uid: string) => Promise<void>;
  tap: (uid: string) => Promise<void>;
  reset: (uid: string) => Promise<void>;
  setTarget: (t: number) => void;
  setDhikr: (d: string) => void;
}

export const useTasbihStore = create<State>((set, get) => ({
  count: 0, target: 33, dhikrType: 'subhan', streak: 0,
  load: async (uid) => { set({ count: _count }); },
  tap: async (uid) => {
    _count++;
    set({ count: _count });
    if (!uid) return;
    try {
      const today = format(new Date(),'yyyy-MM-dd');
      await setDoc(doc(db,'users',uid,'tasbih',today), { count: increment(1), updatedAt: serverTimestamp() }, { merge: true });
    } catch(e) {}
  },
  reset: async (uid) => {
    _count = 0; set({ count: 0 });
    if (!uid) return;
    try {
      const today = format(new Date(),'yyyy-MM-dd');
      await setDoc(doc(db,'users',uid,'tasbih',today), { count: 0, updatedAt: serverTimestamp() });
    } catch(e) {}
  },
  setTarget: (target) => set({ target }),
  setDhikr: (dhikrType) => set({ dhikrType }),
}));
