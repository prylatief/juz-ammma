
import { create } from 'zustand';
import { WorksheetStore } from '../types';

export const useWorksheetStore = create<WorksheetStore>((set, get) => ({
  pages: [{ id: crypto.randomUUID(), blocks: [] }],
  currentPageIndex: 0,
  setPageIndex: (index: number) => set({ currentPageIndex: index }),
  addPage: () => set(state => ({
    pages: [...state.pages, { id: crypto.randomUUID(), blocks: [] }],
    currentPageIndex: state.pages.length
  })),
  addBlockToCurrentPage: (block: { type: 'hafalan' | 'aktivitas' | 'permainan'; payload?: any }) => {
    const { pages, currentPageIndex } = get();
    const newPages = pages.map((page, index) => {
      if (index === currentPageIndex) {
        return { ...page, blocks: [...page.blocks, block] };
      }
      return page;
    });
    set({ pages: newPages });
  },
}));
