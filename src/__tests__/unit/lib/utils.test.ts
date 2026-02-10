import { describe, it, expect } from 'vitest';
import { cn, generateId, formatTime } from '@/lib/utils';

describe('utils', () => {
  describe('cn', () => {
    it('should merge class names correctly', () => {
      expect(cn('foo', 'bar')).toBe('foo bar');
    });

    it('should handle conditional classes', () => {
      expect(cn('foo', false && 'bar', 'baz')).toBe('foo baz');
    });

    it('should handle undefined and null', () => {
      expect(cn('foo', undefined, null, 'bar')).toBe('foo bar');
    });
  });

  describe('generateId', () => {
    it('should generate unique IDs', () => {
      const id1 = generateId();
      const id2 = generateId();
      expect(id1).not.toBe(id2);
    });

    it('should generate string IDs', () => {
      const id = generateId();
      expect(typeof id).toBe('string');
    });
  });

  describe('formatTime', () => {
    it('should format minutes correctly', () => {
      expect(formatTime(30)).toBe('30m');
    });

    it('should format hours correctly', () => {
      expect(formatTime(120)).toBe('2h');
    });

    it('should format hours and minutes correctly', () => {
      expect(formatTime(150)).toBe('2h 30m');
    });
  });
});
