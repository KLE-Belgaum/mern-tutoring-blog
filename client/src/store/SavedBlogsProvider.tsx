import { createContext, useContext, useState, type ReactNode } from 'react';
import { z } from 'zod';

const storageKey = 'stacknotes:saved';
interface SavedState {
  saved: string[];
  storageError: string | null;
  toggle: (slug: string) => void;
}
const SavedContext = createContext<SavedState | null>(null);

function readSaved(): Pick<SavedState, 'saved' | 'storageError'> {
  try {
    const raw = localStorage.getItem(storageKey);
    return { saved: raw ? z.array(z.string()).parse(JSON.parse(raw)) : [], storageError: null };
  } catch (error) {
    console.error('Unable to load saved tutorials', error);
    return { saved: [], storageError: 'Saved tutorials could not be loaded. Bookmarks will stay in this session until storage is available.' };
  }
}

export function SavedBlogsProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(readSaved);
  function toggle(slug: string) {
    const saved = state.saved.includes(slug)
      ? state.saved.filter((item) => item !== slug)
      : [...state.saved, slug];
    let storageError: string | null = null;
    try {
      localStorage.setItem(storageKey, JSON.stringify(saved));
    } catch (error) {
      console.error('Unable to save tutorial bookmark', error);
      storageError = 'Browser storage is unavailable. Your bookmarks will only last for this session.';
    }
    setState({ saved, storageError });
  }
  return <SavedContext.Provider value={{ ...state, toggle }}>{children}</SavedContext.Provider>;
}

export function useSavedBlogs() {
  const context = useContext(SavedContext);
  if (!context) throw new Error('useSavedBlogs must be used inside SavedBlogsProvider');
  return context;
}
