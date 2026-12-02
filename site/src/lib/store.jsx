// Language, progress, XP and streak, kept in this browser's localStorage.
import { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import { STRINGS } from '../i18n/strings.js';
import { nextStreak, today } from './xp.js';

const KEY = 'dsa-cpp-v1';
const EMPTY = {
  lang: 'en',
  finished: {},
  solved: {},
  predictions: { right: 0, total: 0 },
  last: null,
  xp: 0,
  streak: { count: 0, day: null },
  awarded: {}, // award key -> true, so each achievement pays XP once
};

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    if (!saved || typeof saved !== 'object') return EMPTY;
    // Old or hand-edited data must never white-screen the app: keep only well-formed fields.
    const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
    const p = obj(saved.predictions);
    const s = obj(saved.streak);
    return {
      lang: STRINGS[saved.lang] ? saved.lang : EMPTY.lang,
      finished: obj(saved.finished),
      solved: obj(saved.solved),
      predictions: { right: Number(p.right) || 0, total: Number(p.total) || 0 },
      last: typeof saved.last === 'string' ? saved.last : null,
      xp: Math.max(0, Number(saved.xp) || 0),
      streak: { count: Math.max(0, Number(s.count) || 0), day: typeof s.day === 'string' ? s.day : null },
      awarded: obj(saved.awarded),
    };
  } catch {
    return EMPTY; // private window or blocked storage: the site still works, it just forgets
  }
}

const Ctx = createContext(null);

export function StoreProvider({ children }) {
  const [state, setState] = useState(load);
  const [celebration, setCelebration] = useState(null); // { id, points, label } shown by <Celebrate/>
  const seq = useRef(0);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage unavailable: keep working in memory */
    }
    document.documentElement.lang = state.lang === 'hinglish' ? 'hi-Latn' : 'en';
  }, [state]);

  const update = useCallback((fn) => setState((s) => ({ ...s, ...fn(s) })), []);

  // Pays XP once per key, keeps the daily streak, and asks for a celebration.
  const award = useCallback((key, points, label) => {
    setState((s) => {
      if (s.awarded[key]) return s;
      return { ...s, xp: s.xp + points, awarded: { ...s.awarded, [key]: true }, streak: nextStreak(s.streak, today()) };
    });
    setCelebration((c) => (c && c.key === key ? c : { id: ++seq.current, key, points, label }));
  }, []);

  const value = {
    ...state,
    t: STRINGS[state.lang],
    celebration,
    clearCelebration: () => setCelebration(null),
    setLang: (lang) => update(() => ({ lang })),
    visit: (id) => update((s) => (s.last === id ? {} : { last: id })),
    finish: (id) => {
      update((s) => ({ finished: { ...s.finished, [id]: true } }));
      award(`finish:${id}`, 30, STRINGS[state.lang].xpFinish);
    },
    solve: (id) => {
      update((s) => ({ solved: { ...s.solved, [id]: true } }));
      award(`solve:${id}`, 50, STRINGS[state.lang].xpSolve);
    },
    predicted: (right, key) => {
      update((s) => ({ predictions: { right: s.predictions.right + (right ? 1 : 0), total: s.predictions.total + 1 } }));
      if (right) award(`predict:${key}`, 10, STRINGS[state.lang].xpPredict);
    },
    award,
    reset: () => update((s) => ({ ...EMPTY, lang: s.lang })),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useStore = () => useContext(Ctx);
