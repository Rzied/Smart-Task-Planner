import OpenAI from 'openai';
import type { AIAnalysis, Priority } from '@/types/task';

const getOpenAIClient = () => {
  const apiKey = (import.meta.env as { VITE_OPENAI_API_KEY?: string }).VITE_OPENAI_API_KEY;

  if (!apiKey || apiKey.trim() === '') {
    return null;
  }

  return new OpenAI({
    apiKey,
    dangerouslyAllowBrowser: true,
  });
};

const PRIORITY_PROMPT = `You are a task priority assistant. Analyze the task and suggest a priority level.

Respond ONLY with valid JSON in this exact format:
{
  "suggestedPriority": "low" | "medium" | "high" | "urgent",
  "confidence": 0.0-1.0,
  "reasoning": "brief explanation"
}

Priority guidelines:
- urgent: Time-sensitive, critical blocking issues, deadlines today/tomorrow
- high: Important but not immediately critical, deadlines this week
- medium: Standard tasks, no immediate deadline
- low: Nice to have, can be deferred`;

let lastCallTime = 0;
const MIN_CALL_INTERVAL = 2000; // 2 seconds between calls
let pendingPromise: Promise<AIAnalysis> | null = null;

export async function suggestPriority(
  title: string,
  description?: string
): Promise<AIAnalysis> {
  const now = Date.now();
  const timeSinceLastCall = now - lastCallTime;

  // If there's a pending request, return it
  if (pendingPromise) {
    return pendingPromise;
  }

  // Check if OpenAI client is available
  const openai = getOpenAIClient();
  if (!openai) {
    // No API key, use keyword analysis directly
    const keywordPriority = analyzeKeywords(title, description);
    const confidence = calculateConfidence(title, description);
    return {
      suggestedPriority: keywordPriority,
      confidence,
      reasoning: 'Using keyword-based analysis (no API key)',
    };
  }

  // Rate limiting
  if (timeSinceLastCall < MIN_CALL_INTERVAL) {
    const delay = MIN_CALL_INTERVAL - timeSinceLastCall;
    await new Promise(resolve => setTimeout(resolve, delay));
  }

  const requestPromise = (async () => {
    try {
      const response = await openai.responses.create({
        model: 'gpt-4.1-mini',
        input: `${PRIORITY_PROMPT}

Task: ${title}
${description ? `Description: ${description}` : ''}`,
      });

      lastCallTime = Date.now();

      const outputItem = response.output[0];
      if (outputItem && 'content' in outputItem) {
        const content = outputItem.content[0];
        if (content && content.type === 'output_text') {
          const result = JSON.parse(content.text);
          return {
            suggestedPriority: result.suggestedPriority as Priority,
            confidence: result.confidence,
            reasoning: result.reasoning,
          };
        }
      }

      throw new Error('Invalid response format');
    } catch (error) {
      console.error('AI priority suggestion failed:', error);
      // Return fallback analysis
      return {
        suggestedPriority: analyzeKeywords(title, description),
        confidence: 0.5,
        reasoning: 'AI unavailable - using keyword-based fallback',
      };
    } finally {
      pendingPromise = null;
    }
  })();

  pendingPromise = requestPromise;
  return requestPromise;
}

export function analyzeKeywords(title: string, description?: string): Priority {
  const text = `${title} ${description || ''}`.toLowerCase();

  const urgentKeywords = ['urgent', 'asap', 'emergency', 'critical', 'immediately', 'today', 'tomorrow'];
  const highKeywords = ['important', 'priority', 'soon', 'this week', 'deadline', 'blocking'];
  const lowKeywords = ['maybe', 'eventually', 'someday', 'nice to have', 'when possible', 'low priority'];

  if (urgentKeywords.some(kw => text.includes(kw))) return 'urgent';
  if (highKeywords.some(kw => text.includes(kw))) return 'high';
  if (lowKeywords.some(kw => text.includes(kw))) return 'low';

  return 'medium';
}

export function calculateConfidence(
  _title: string,
  description?: string
): number {
  let confidence = 0.5;

  // More description = higher confidence
  if (description && description.length > 50) {
    confidence += 0.2;
  }

  // Has tags = higher confidence
  if (description && /#\w+/.test(description)) {
    confidence += 0.1;
  }

  // Has time estimates = higher confidence
  if (description && /\d+\s*(min|hour|hr)/i.test(description)) {
    confidence += 0.15;
  }

  return Math.min(confidence, 1.0);
}
