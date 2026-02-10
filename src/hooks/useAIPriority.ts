import { useState, useCallback } from 'react';
import { suggestPriority, analyzeKeywords, calculateConfidence } from '@/lib/ai';
import { useAIStore } from '@/store/aiStore';
import type { AIAnalysis } from '@/types/task';

interface UseAIPriorityResult {
  isLoading: boolean;
  error: string | null;
  suggestion: AIAnalysis | null;
  getSuggestion: (title: string, description?: string) => Promise<AIAnalysis>;
  clearError: () => void;
}

export function useAIPriority(): UseAIPriorityResult {
  const [localLoading, setLocalLoading] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [localSuggestion, setLocalSuggestion] = useState<AIAnalysis | null>(null);

  const isLoading = useAIStore((state) => state.isLoading);
  const error = useAIStore((state) => state.error);
  const setLoading = useAIStore((state) => state.setLoading);
  const setError = useAIStore((state) => state.setError);

  const getSuggestion = useCallback(async (
    title: string,
    description?: string
  ): Promise<AIAnalysis> => {
    setLocalLoading(true);
    setLocalError(null);
    setLoading(true);
    setError(null);

    try {
      // First, get a quick keyword-based analysis
      const keywordPriority = analyzeKeywords(title, description);
      const confidence = calculateConfidence(title, description);

      // If confidence is high enough, skip AI call
      if (confidence > 0.7) {
        const analysis: AIAnalysis = {
          suggestedPriority: keywordPriority,
          confidence,
          reasoning: 'Based on keyword analysis',
        };
        setLocalSuggestion(analysis);
        setLoading(false);
        setLocalLoading(false);
        return analysis;
      }

      // Otherwise, call AI for better suggestion
      const analysis = await suggestPriority(title, description);
      setLocalSuggestion(analysis);
      setLoading(false);
      setLocalLoading(false);
      return analysis;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to get AI suggestion';
      setLocalError(errorMessage);
      setError(errorMessage);

      // Fallback to keyword analysis
      const fallback: AIAnalysis = {
        suggestedPriority: analyzeKeywords(title, description),
        confidence: 0.5,
        reasoning: 'Using keyword-based fallback',
      };
      setLocalSuggestion(fallback);
      setLoading(false);
      setLocalLoading(false);
      return fallback;
    }
  }, [setLoading, setError, setLocalLoading, setLocalError, setLocalSuggestion]);

  const clearError = useCallback(() => {
    setLocalError(null);
    setError(null);
  }, [setError]);

  return {
    isLoading: isLoading || localLoading,
    error: error || localError,
    suggestion: localSuggestion,
    getSuggestion,
    clearError,
  };
}
