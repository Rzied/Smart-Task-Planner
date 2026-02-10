import { useTaskStore } from '@/store/taskStore';
import type { TaskInput } from '@/types/task';

export function useTaskActions() {
  const addTask = useTaskStore((state) => state.addTask);
  const updateTask = useTaskStore((state) => state.updateTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const moveTask = useTaskStore((state) => state.moveTask);
  const setSelectedTask = useTaskStore((state) => state.setSelectedTask);

  const createTask = (input: TaskInput) => {
    const id = addTask(input);
    setSelectedTask(id);
    return id;
  };

  const editTask = (id: string, updates: Partial<TaskInput>) => {
    updateTask(id, updates);
  };

  const removeTask = (id: string) => {
    deleteTask(id);
  };

  const changeTaskStatus = (id: string, status: 'backlog' | 'todo' | 'in-progress' | 'done') => {
    moveTask(id, status);
  };

  return {
    createTask,
    editTask,
    removeTask,
    changeTaskStatus,
    setSelectedTask,
  };
}
