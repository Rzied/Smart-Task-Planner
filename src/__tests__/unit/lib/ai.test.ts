import { describe, it, expect } from 'vitest';
import { analyzeKeywords, calculateConfidence } from '@/lib/ai';

describe('AI lib', () => {
  describe('analyzeKeywords', () => {
    it('should detect urgent keywords', () => {
      expect(analyzeKeywords('Fix urgent bug', '')).toBe('urgent');
      expect(analyzeKeywords('Emergency situation', '')).toBe('urgent');
    });

    it('should detect high priority keywords', () => {
      expect(analyzeKeywords('Important feature', '')).toBe('high');
      expect(analyzeKeywords('Deadline this week', '')).toBe('high');
    });

    it('should detect low priority keywords', () => {
      expect(analyzeKeywords('Maybe do this', '')).toBe('low');
      expect(analyzeKeywords('Nice to have task', '')).toBe('low');
    });

    it('should default to medium', () => {
      expect(analyzeKeywords('Regular task', '')).toBe('medium');
    });
  });

  describe('calculateConfidence', () => {
    it('should increase confidence with longer descriptions', () => {
      const shortConf = calculateConfidence('Title', 'Short');
      const longConf = calculateConfidence('Title', 'This is a much longer description with plenty of details about the task');

      expect(longConf).toBeGreaterThan(shortConf);
    });

    it('should detect tags and increase confidence', () => {
      const noTagConf = calculateConfidence('Title', 'No tags here');
      const withTagConf = calculateConfidence('Title', 'This has a #tag');

      expect(withTagConf).toBeGreaterThan(noTagConf);
    });

    it('should detect time estimates', () => {
      const noTimeConf = calculateConfidence('Title', 'No time mentioned');
      const withTimeConf = calculateConfidence('Title', 'Will take 30 min to complete');

      expect(withTimeConf).toBeGreaterThan(noTimeConf);
    });

    it('should not exceed 1.0 confidence', () => {
      const maxConf = calculateConfidence('Title', 'Very detailed description with #tags and will take 2 hours to complete properly');
      expect(maxConf).toBeLessThanOrEqual(1.0);
    });
  });
});
