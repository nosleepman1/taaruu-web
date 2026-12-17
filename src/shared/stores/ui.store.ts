import { create } from 'zustand';

export type ThemeMode = 'dark' | 'light';

interface UiState {
  readonly isCommandOpen: boolean;
  readonly theme: ThemeMode;
  readonly openCommand: () => void;
  readonly closeCommand: () => void;
  readonly toggleCommand: () => void;
  readonly setTheme: (theme: ThemeMode) => void;
  readonly toggleTheme: () => void;
}

export const useUiStore = create<UiState>()((set) => ({
  isCommandOpen: false,
  theme: 'dark',
  openCommand: () => set({ isCommandOpen: true }),
  closeCommand: () => set({ isCommandOpen: false }),
  toggleCommand: () => set((state) => ({ isCommandOpen: !state.isCommandOpen })),
  setTheme: (theme) => set({ theme }),
  toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
}));
