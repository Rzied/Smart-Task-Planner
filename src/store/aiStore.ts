import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import type { AIAnalysis } from '@/types/task';

interface AIState {
  isLoading: boolean;
  error: string | null;
  suggestions: Map<string, AIAnalysis>;

  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSuggestion: (taskId: string, analysis: AIAnalysis) => void;
  getSuggestion: (taskId: string) => AIAnalysis | undefined;
  clearSuggestions: () => void;
}

export const useAIStore = create<AIState>()(
  devtools(
    immer((set, get) => ({
      isLoading: false,
      error: null,
      suggestions: new Map(),

      setLoading: (loading) => {
        set({ isLoading: loading });
      },

      setError: (error) => {
        set({ error });
      },

      setSuggestion: (taskId, analysis) => {
        set((state) => {
          state.suggestions.set(taskId, analysis);
        });
      },

      getSuggestion: (taskId) => {
        return get().suggestions.get(taskId);
      },

      clearSuggestions: () => {
        set((state) => {
          state.suggestions.clear();
        });
      },
    })),
    { name: 'AIStore' }
  )
);
