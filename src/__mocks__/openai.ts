import { vi } from 'vitest';

export const mockAnalysis = {
  suggestedPriority: 'medium' as const,
  confidence: 0.85,
  reasoning: 'Based on task complexity and keywords',
};

export function createMockOpenAI() {
  return {
    responses: {
      create: vi.fn().mockResolvedValue({
        output: [{
          content: [{
            type: 'output_text' as const,
            text: JSON.stringify(mockAnalysis),
          }],
        }],
      }),
    },
  };
}
