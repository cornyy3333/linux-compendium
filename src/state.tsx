import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react';

export interface SavedPage { title: string; path: string }
type Persisted = {
  theme: 'dark' | 'light';
  favorites: SavedPage[];
  recent: SavedPage[];
  progress: Record<string, number>;
  roadmap: string[];
  activity: Record<string, string[]>;
  achievementsEnabled: boolean;
};
const initial: Persisted = { theme: 'dark', favorites: [], recent: [], progress: {}, roadmap: [], activity: {}, achievementsEnabled: true };
const storageKey = 'linux-compendium-v1';

function read(): Persisted {
  try {
    const result = JSON.parse(localStorage.getItem(storageKey) || '{}');
    return {
      theme: result.theme === 'light' ? 'light' : 'dark',
      favorites: Array.isArray(result.favorites) ? result.favorites : [],
      recent: Array.isArray(result.recent) ? result.recent : [],
      roadmap: Array.isArray(result.roadmap) ? result.roadmap : [],
      activity: result.activity && typeof result.activity === 'object' ? result.activity : {},
      achievementsEnabled: result.achievementsEnabled !== false,
      progress: result.progress && typeof result.progress === 'object' ? result.progress : {},
    };
  } catch {
    return initial;
  }
}

const Store = createContext<null | (Persisted & {
  toggleTheme(): void;
  toggleFavorite(page: SavedPage): void;
  visit(page: SavedPage): void;
  toggleRoadmap(id: string): void;
  recordActivity(category: 'commands' | 'distros' | 'history' | 'terminal-tasks', ...ids: string[]): void;
  toggleAchievements(): void;
  complete(lesson: string, score: number): void;
})>(null);

export function StoreProvider({ children }: PropsWithChildren) {
  const [state, setState] = useState(read);
  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
    try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch { /* private storage */ }
  }, [state]);
  return <Store.Provider value={{
    ...state,
    toggleTheme: () => setState(s => ({ ...s, theme: s.theme === 'dark' ? 'light' : 'dark' })),
    toggleFavorite: page => setState(s => ({
      ...s, favorites: s.favorites.some(p => p.path === page.path)
        ? s.favorites.filter(p => p.path !== page.path) : [page, ...s.favorites],
    })),
    visit: page => setState(s => s.recent[0]?.path === page.path && s.recent[0]?.title === page.title ? s : ({
      ...s, recent: [page, ...s.recent.filter(p => p.path !== page.path)].slice(0, 14),
    })),
    toggleRoadmap: id => setState(s => ({
      ...s, roadmap: s.roadmap.includes(id) ? s.roadmap.filter(topic => topic !== id) : [...s.roadmap, id],
    })),
    recordActivity: (category, ...ids) => setState(s => {
      if (!s.achievementsEnabled) return s;
      const previous = s.activity[category] || [];
      const next = [...new Set([...previous, ...ids])];
      return next.length === previous.length ? s : { ...s, activity: { ...s.activity, [category]: next } };
    }),
    toggleAchievements: () => setState(s => ({ ...s, achievementsEnabled: !s.achievementsEnabled })),
    complete: (lesson, score) => setState(s => ({
      ...s, progress: { ...s.progress, [lesson]: Math.max(score, s.progress[lesson] || 0) },
    })),
  }}>{children}</Store.Provider>;
}

export function useStore() {
  const state = useContext(Store);
  if (!state) throw new Error('StoreProvider fehlt');
  return state;
}
