import { create } from 'zustand';

interface NewsState {
  loading: boolean;
  setLoading: (loading: boolean) => void;
  categories: string[];
  setCategories: (categories: string[]) => void;
  previewImage: string;
  setPreviewImage: (img: string) => void;
  isPreview: boolean;
  setIsPreview: (val: boolean) => void;
}

export const useNewsStore = create<NewsState>((set) => ({
  loading: false,
  setLoading: (loading) => set({ loading }),
  categories: [],
  setCategories: (categories) => set({ categories }),
  previewImage: '',
  setPreviewImage: (img) => set({ previewImage: img }),
  isPreview: false,
  setIsPreview: (val) => set({ isPreview: val }),
}));
