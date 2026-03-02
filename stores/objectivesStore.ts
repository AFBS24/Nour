import { create } from 'zustand';
import { db } from '../services/firebase';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { format } from 'date-fns';

export interface Objective {
  id: string; title: string; isDone: boolean;
  category: 'salat' | 'doua' | 'lecture' | 'dhikr' | 'custom';
  completedAt: string | null;
}

const DEFAULT: Omit<Objective,'id'>[] = [
  { title: '100 Salawat', isDone: false, category: 'dhikr', completedAt: null },
  { title: 'Doua du matin', isDone: false, category: 'doua', completedAt: null },
  { title: 'Lecture 5 min du Coran', isDone: false, category: 'lecture', completedAt: null },
];

let _local: Objective[] = DEFAULT.map((o, i) => ({ ...o, id: `d${i}` }));

async function save(uid: string, items: Objective[]) {
  _local = items;
  if (!uid) return;
  try {
    const ref = doc(db, 'users', uid, 'objectives', format(new Date(), 'yyyy-MM-dd'));
    await setDoc(ref, { items, updatedAt: serverTimestamp() }, { merge: true });
  } catch(e) {}
}

const rate = (items: Objective[]) => items.length === 0 ? 0 : Math.round(items.filter(o=>o.isDone).length/items.length*100);

interface State {
  objectives: Objective[]; completionRate: number;
  load: (uid: string) => Promise<void>;
  toggle: (uid: string, id: string) => Promise<void>;
  add: (uid: string, title: string, category: Objective['category']) => Promise<void>;
  remove: (uid: string, id: string) => Promise<void>;
}

export const useObjectivesStore = create<State>((set, get) => ({
  objectives: [], completionRate: 0,
  load: async (uid) => {
    if (!uid) { set({ objectives: _local, completionRate: rate(_local) }); return; }
    try {
      const ref = doc(db, 'users', uid, 'objectives', format(new Date(), 'yyyy-MM-dd'));
      const snap = await getDoc(ref);
      const items = snap.exists() ? snap.data().items : DEFAULT.map((o,i)=>({...o,id:`d${i}_${Date.now()}`}));
      if (!snap.exists()) await setDoc(ref, { items, createdAt: serverTimestamp() });
      _local = items;
      set({ objectives: items, completionRate: rate(items) });
    } catch(e) { set({ objectives: _local, completionRate: rate(_local) }); }
  },
  toggle: async (uid, id) => {
    const items = get().objectives.map(o => o.id===id ? {...o, isDone:!o.isDone, completedAt:!o.isDone?new Date().toISOString():null} : o);
    await save(uid, items); set({ objectives: items, completionRate: rate(items) });
  },
  add: async (uid, title, category) => {
    const items = [...get().objectives, { id:`c_${Date.now()}`, title, isDone:false, category, completedAt:null }];
    await save(uid, items); set({ objectives: items, completionRate: rate(items) });
  },
  remove: async (uid, id) => {
    const items = get().objectives.filter(o => o.id!==id);
    await save(uid, items); set({ objectives: items, completionRate: rate(items) });
  },
}));
