import { memo } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { motion } from 'framer-motion';
import { GripVertical, Clock, Tag, Sparkles } from 'lucide-react';
import type { Task } from '@/types/task';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { formatTime } from '@/lib/utils';

interface TaskCardProps {
  task: Task;
  isSelected?: boolean;
  onSelect?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onStatusChange?: (status: Task['status']) => void;
}

const priorityColors = {
  low: 'border-l-blue-500',
  medium: 'border-l-yellow-500',
  high: 'border-l-orange-500',
  urgent: 'border-l-red-500',
};

const priorityLabels = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  urgent: 'Urgent',
};

const priorityBadgeColors = {
  low: 'bg-blue-100 text-blue-700 border-blue-200',
  medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  high: 'bg-orange-100 text-orange-700 border-orange-200',
  urgent: 'bg-red-100 text-red-700 border-red-200',
};

export const TaskCard = memo<TaskCardProps>(({
  task,
  isSelected = false,
  onSelect,
  onEdit,
  onDelete,
  onStatusChange,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    disabled: false,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={cn(
        'group relative bg-card border border-border rounded-lg p-4 shadow-sm',
        'border-l-4 transition-all duration-200 cursor-grab active:cursor-grabbing',
        priorityColors[task.priority],
        isDragging && 'opacity-50 shadow-lg',
        isSelected && 'ring-2 ring-primary ring-offset-2'
      )}
      {...attributes}
      {...listeners}
    >
      {/* Drag Handle Icon (always visible on desktop) */}
      <div className="absolute top-2 right-2 p-1 rounded opacity-40 group-hover:opacity-100 transition-opacity pointer-events-none">
        <GripVertical className="h-4 w-4 text-muted-foreground" />
      </div>

      {/* AI Suggestion Indicator */}
      {task.aiSuggested && task.confidence && (
        <div className="flex items-center gap-1 mb-2">
          <Sparkles className="h-3 w-3 text-purple-500" />
          <span className="text-xs text-purple-500">
            AI suggested ({Math.round(task.confidence * 100)}% confidence)
          </span>
        </div>
      )}

      {/* Title */}
      <h3 className="font-medium text-sm leading-tight mb-2 pr-6">
        {task.title}
      </h3>

      {/* Description */}
      {task.description && (
        <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
          {task.description}
        </p>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {/* Priority Badge */}
          <span className={cn(
            'text-[10px] px-2 py-0.5 rounded-full border font-medium',
            priorityBadgeColors[task.priority]
          )}>
            {priorityLabels[task.priority]}
          </span>

          {/* Estimated Time */}
          {task.estimatedTime && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              <span>{formatTime(task.estimatedTime)}</span>
            </div>
          )}
        </div>

        {/* Tags */}
        {task.tags.length > 0 && (
          <div className="flex items-center gap-1">
            <Tag className="h-3 w-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{task.tags.length}</span>
          </div>
        )}
      </div>

      {/* Action Buttons (visible on hover) */}
      <div className={cn(
        'absolute top-8 right-2 flex flex-col gap-1',
        'opacity-0 group-hover:opacity-100 transition-opacity',
        'pointer-events-auto'
      )}>
        <Button
          size="sm"
          variant="ghost"
          onClick={(e) => { e.stopPropagation(); onEdit?.(); }}
          className="h-6 w-6 p-0"
        >
          ✏️
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={(e) => { e.stopPropagation(); onDelete?.(); }}
          className="h-6 w-6 p-6 text-destructive hover:text-destructive"
        >
          🗑️
        </Button>
      </div>
    </motion.div>
  );
});

TaskCard.displayName = 'TaskCard';
