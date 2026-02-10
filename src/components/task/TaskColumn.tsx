import { memo } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import type { Status, Task } from '@/types/task';
import { TaskCard } from './TaskCard';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface TaskColumnProps {
  status: Status;
  title: string;
  tasks: Task[];
  onAddTask?: () => void;
  onEditTask?: (task: Task) => void;
  onDeleteTask?: (taskId: string) => void;
  onStatusChange?: (taskId: string, newStatus: Status) => void;
  onTaskSelect?: (taskId: string) => void;
  selectedTaskId?: string | null;
}

const statusColors = {
  backlog: 'bg-slate-100 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800',
  todo: 'bg-blue-50 dark:bg-blue-950/50 border-blue-200 dark:border-blue-800',
  'in-progress': 'bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800',
  done: 'bg-green-50 dark:bg-green-950/50 border-green-200 dark:border-green-800',
};

const statusIcons = {
  backlog: '📋',
  todo: '📝',
  'in-progress': '🚀',
  done: '✅',
};

export const TaskColumn = memo<TaskColumnProps>(({
  status,
  title,
  tasks,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onStatusChange,
  onTaskSelect,
  selectedTaskId,
}) => {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
  });

  return (
    <motion.div
      layout
      className={cn(
        'flex flex-col h-full rounded-xl border-2 border-dashed transition-colors duration-200',
        statusColors[status],
        isOver && 'ring-2 ring-primary ring-offset-2'
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border/50">
        <div className="flex items-center gap-2">
          <span className="text-lg">{statusIcons[status]}</span>
          <h2 className="font-semibold">{title}</h2>
          <span className={cn(
            'ml-2 px-2 py-0.5 rounded-full text-xs font-medium',
            'bg-background/50'
          )}>
            {tasks.length}
          </span>
        </div>
        <Button
          size="sm"
          variant="ghost"
          onClick={onAddTask}
          className="h-8 w-8 p-0"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {/* Tasks List */}
      <div
        ref={setNodeRef}
        className="flex-1 overflow-y-auto p-3 space-y-3 min-h-[200px]"
      >
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          <AnimatePresence mode="popLayout">
            {tasks.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex items-center justify-center text-center text-muted-foreground text-sm py-8"
              >
                Drop tasks here or click + to add
              </motion.div>
            ) : (
              tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  isSelected={selectedTaskId === task.id}
                  onSelect={() => onTaskSelect?.(task.id)}
                  onEdit={() => onEditTask?.(task)}
                  onDelete={() => onDeleteTask?.(task.id)}
                  onStatusChange={(newStatus) => onStatusChange?.(task.id, newStatus)}
                />
              ))
            )}
          </AnimatePresence>
        </SortableContext>
      </div>
    </motion.div>
  );
});

TaskColumn.displayName = 'TaskColumn';
