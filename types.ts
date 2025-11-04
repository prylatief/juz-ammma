
import { SURAH_DATA } from './constants';

export type SurahName = keyof typeof SURAH_DATA;

export type SurahDetails = {
  readonly arab: string;
  readonly translit: string;
  readonly arti: string;
};

export type SurahData = {
  [key in SurahName]: SurahDetails;
};

export type BlockType = 'hafalan' | 'aktivitas' | 'permainan';

export type BlockData = {
  type: BlockType;
  payload?: any;
};

export type PageData = {
  id: string;
  blocks: BlockData[];
};

export interface WorksheetStore {
  pages: PageData[];
  currentPageIndex: number;
  setPageIndex: (index: number) => void;
  addPage: () => void;
  addBlockToCurrentPage: (block: BlockData) => void;
}
