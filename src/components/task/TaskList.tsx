import { memo } from 'react';
import { TaskColumn } from './TaskColumn';
import { useTaskStore } from '@/store/taskStore';
import type { Task, Status } from '@/types/task';

interface TaskListProps {
  onEditTask?: (task: Task) => void;
  onDeleteTask?: (taskId: string) => void;
  onStatusChange?: (taskId: string, newStatus: Status) => void;
  onTaskSelect?: (taskId: string) => void;
  onAddTask?: () => void;
}

export const TaskList = memo<TaskListProps>(({
  onEditTask,
  onDeleteTask,
  onStatusChange,
  onTaskSelect,
  onAddTask,
}) => {
  const getTasksByStatus = useTaskStore((state) => state.getTasksByStatus);
  const selectedTaskId = useTaskStore((state) => state.selectedTaskId);

  const backlogTasks = getTasksByStatus('backlog');
  const todoTasks = getTasksByStatus('todo');
  const inProgressTasks = getTasksByStatus('in-progress');
  const doneTasks = getTasksByStatus('done');

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 h-full">
      <TaskColumn
        status="backlog"
        title="Backlog"
        tasks={backlogTasks}
        selectedTaskId={selectedTaskId}
        onAddTask={onAddTask}
        onEditTask={onEditTask}
        onDeleteTask={onDeleteTask}
        onStatusChange={onStatusChange}
        onTaskSelect={onTaskSelect}
      />
      <TaskColumn
        status="todo"
        title="To Do"
        tasks={todoTasks}
        selectedTaskId={selectedTaskId}
        onAddTask={onAddTask}
        onEditTask={onEditTask}
        onDeleteTask={onDeleteTask}
        onStatusChange={onStatusChange}
        onTaskSelect={onTaskSelect}
      />
      <TaskColumn
        status="in-progress"
        title="In Progress"
        tasks={inProgressTasks}
        selectedTaskId={selectedTaskId}
        onAddTask={onAddTask}
        onEditTask={onEditTask}
        onDeleteTask={onDeleteTask}
        onStatusChange={onStatusChange}
        onTaskSelect={onTaskSelect}
      />
      <TaskColumn
        status="done"
        title="Done"
        tasks={doneTasks}
        selectedTaskId={selectedTaskId}
        onAddTask={onAddTask}
        onEditTask={onEditTask}
        onDeleteTask={onDeleteTask}
        onStatusChange={onStatusChange}
        onTaskSelect={onTaskSelect}
      />
    </div>
  );
});

TaskList.displayName = 'TaskList';
