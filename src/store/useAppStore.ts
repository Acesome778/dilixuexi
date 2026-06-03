import { create } from 'zustand';

type Category = 'location' | 'terrain' | 'climate' | 'rivers' | 'humanities';

interface AppState {
  currentCategory: Category;
  setCurrentCategory: (category: Category) => void;
  resetCategory: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentCategory: 'location',
  setCurrentCategory: (category) => set({ currentCategory: category }),
  resetCategory: () => set({ currentCategory: 'location' }),
}));
