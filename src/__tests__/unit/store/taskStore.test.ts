import { describe, it, expect, beforeEach } from 'vitest';
import { useTaskStore } from '@/store/taskStore';
import type { TaskInput } from '@/types/task';

describe('taskStore', () => {
  beforeEach(() => {
    // Reset store before each test
    useTaskStore.setState({ tasks: [] });
  });

  describe('addTask', () => {
    it('should add a new task', () => {
      const store = useTaskStore.getState();
      const taskInput: TaskInput = {
        title: 'Test Task',
        description: 'Test Description',
        priority: 'high',
      };

      const id = store.addTask(taskInput);

      const tasks = useTaskStore.getState().tasks;
      expect(tasks).toHaveLength(1);
      expect(tasks[0].title).toBe('Test Task');
      expect(tasks[0].priority).toBe('high');
      expect(tasks[0].id).toBe(id);
    });

    it('should assign default values', () => {
      const store = useTaskStore.getState();
      const taskInput: TaskInput = {
        title: 'Test Task',
      };

      store.addTask(taskInput);

      const tasks = useTaskStore.getState().tasks;
      expect(tasks[0].status).toBe('backlog');
      expect(tasks[0].priority).toBe('medium');
      expect(tasks[0].tags).toEqual([]);
    });
  });

  describe('updateTask', () => {
    it('should update existing task', () => {
      const store = useTaskStore.getState();
      const id = store.addTask({ title: 'Original Title' });

      store.updateTask(id, { title: 'Updated Title' });

      const tasks = useTaskStore.getState().tasks;
      expect(tasks[0].title).toBe('Updated Title');
    });
  });

  describe('deleteTask', () => {
    it('should delete task', () => {
      const store = useTaskStore.getState();
      const id = store.addTask({ title: 'To Delete' });
      expect(useTaskStore.getState().tasks).toHaveLength(1);

      store.deleteTask(id);

      expect(useTaskStore.getState().tasks).toHaveLength(0);
    });
  });

  describe('moveTask', () => {
    it('should change task status', () => {
      const store = useTaskStore.getState();
      const id = store.addTask({ title: 'Test Task' });

      store.moveTask(id, 'done');

      const tasks = useTaskStore.getState().tasks;
      expect(tasks[0].status).toBe('done');
    });
  });

  describe('getTasksByStatus', () => {
    it('should filter tasks by status', () => {
      const store = useTaskStore.getState();
      store.addTask({ title: 'Task 1', status: 'todo' });
      store.addTask({ title: 'Task 2', status: 'done' });
      store.addTask({ title: 'Task 3', status: 'todo' });

      const todoTasks = store.getTasksByStatus('todo');
      const doneTasks = store.getTasksByStatus('done');

      expect(todoTasks).toHaveLength(2);
      expect(doneTasks).toHaveLength(1);
    });
  });
});
