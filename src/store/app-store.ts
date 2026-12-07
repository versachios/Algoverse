import { create } from "zustand";

export type ThemeMode = "dark" | "light";

const STORAGE_THEME = "algoverse-theme";
const STORAGE_PROGRESS = "algoverse-completed-lessons";
const STORAGE_QUIZZES = "algoverse-passed-quizzes";

function readJsonArray(key: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function readInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return "dark";
  try {
    const saved = localStorage.getItem(STORAGE_THEME);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // ignore
  }
  return "dark";
}

interface AppState {
  hydrated: boolean;
  theme: ThemeMode;
  completedLessons: string[];
  passedQuizzes: string[];
  commandOpen: boolean;
  hydrate: () => void;
  toggleTheme: () => void;
  markCompleted: (slug: string) => void;
  toggleCompleted: (slug: string) => void;
  markQuizPassed: (slug: string) => void;
  setCommandOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  hydrated: false,
  theme: "dark",
  completedLessons: [],
  passedQuizzes: [],
  commandOpen: false,

  hydrate: () => {
    if (get().hydrated || typeof window === "undefined") return;
    const theme = readInitialTheme();
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    set({
      hydrated: true,
      theme,
      completedLessons: readJsonArray(STORAGE_PROGRESS),
      passedQuizzes: readJsonArray(STORAGE_QUIZZES),
    });
  },

  toggleTheme: () => {
    const next: ThemeMode = get().theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(STORAGE_THEME, next);
      if (next === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    } catch {
      // ignore
    }
    set({ theme: next });
  },

  markCompleted: (slug) => {
    const cur = get().completedLessons;
    if (cur.includes(slug)) return;
    const next = [...cur, slug];
    try {
      localStorage.setItem(STORAGE_PROGRESS, JSON.stringify(next));
    } catch {
      // ignore
    }
    set({ completedLessons: next });
  },

  toggleCompleted: (slug) => {
    const cur = get().completedLessons;
    const next = cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug];
    try {
      localStorage.setItem(STORAGE_PROGRESS, JSON.stringify(next));
    } catch {
      // ignore
    }
    set({ completedLessons: next });
  },

  markQuizPassed: (slug) => {
    const cur = get().passedQuizzes;
    if (cur.includes(slug)) return;
    const next = [...cur, slug];
    try {
      localStorage.setItem(STORAGE_QUIZZES, JSON.stringify(next));
    } catch {
      // ignore
    }
    set({ passedQuizzes: next });
    get().markCompleted(slug);
  },

  setCommandOpen: (open) => set({ commandOpen: open }),
}));
