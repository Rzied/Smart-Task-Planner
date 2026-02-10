import { memo } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Info } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { AIAnalysis } from '@/types/task';

interface PrioritySuggestionProps {
  analysis: AIAnalysis;
  onApply?: () => void;
  onDismiss?: () => void;
}

export const PrioritySuggestion = memo<PrioritySuggestionProps>(({
  analysis,
  onApply,
  onDismiss,
}) => {
  const confidenceColor =
    analysis.confidence >= 0.8 ? 'text-green-500' :
    analysis.confidence >= 0.5 ? 'text-yellow-500' :
    'text-red-500';

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex items-start gap-3 p-3 bg-purple-50 dark:bg-purple-950/30 rounded-lg border border-purple-200 dark:border-purple-800"
    >
      <div className="flex-shrink-0">
        <Sparkles className="h-5 w-5 text-purple-500" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-medium text-sm">AI Suggested Priority:</span>
          <Badge variant={analysis.suggestedPriority}>
            {analysis.suggestedPriority}
          </Badge>
        </div>

        <p className="text-xs text-muted-foreground mb-2">
          {analysis.reasoning}
        </p>

        <div className="flex items-center gap-1 text-xs">
          <Info className="h-3 w-3" />
          <span className={confidenceColor}>
            {Math.round(analysis.confidence * 100)}% confidence
          </span>
        </div>
      </div>

      {(onApply || onDismiss) && (
        <div className="flex gap-2">
          {onDismiss && (
            <button
              onClick={onDismiss}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Dismiss
            </button>
          )}
          {onApply && (
            <button
              onClick={onApply}
              className="text-xs font-medium text-purple-600 hover:text-purple-700 transition-colors"
            >
              Apply
            </button>
          )}
        </div>
      )}
    </motion.div>
  );
});

PrioritySuggestion.displayName = 'PrioritySuggestion';
