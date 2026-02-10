import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import type { Task, TaskInput, Priority, Status } from '@/types/task';
import { generateId } from '@/lib/utils';

interface TaskState {
  tasks: Task[];
  selectedTaskId: string | null;
  focusMode: boolean;
  sidebarOpen: boolean;
  searchQuery: string;
  filterStatus: Status | 'all';
  filterPriority: Priority | 'all';

  // Actions
  addTask: (task: TaskInput) => string;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  moveTask: (id: string, newStatus: Status) => void;
  setSelectedTask: (id: string | null) => void;
  toggleFocusMode: () => void;
  toggleSidebar: () => void;
  setSearchQuery: (query: string) => void;
  setFilterStatus: (status: Status | 'all') => void;
  setFilterPriority: (priority: Priority | 'all') => void;
  getTasksByStatus: (status: Status) => Task[];
  getFilteredTasks: () => Task[];
}

export const useTaskStore = create<TaskState>()(
  devtools(
    persist(
      immer((set, get) => ({
        tasks: [],
        selectedTaskId: null,
        focusMode: false,
        sidebarOpen: true,
        searchQuery: '',
        filterStatus: 'all',
        filterPriority: 'all',

        addTask: (taskInput) => {
          const id = generateId();
          const now = new Date();

          const newTask: Task = {
            id,
            title: taskInput.title,
            description: taskInput.description,
            priority: taskInput.priority || 'medium',
            status: taskInput.status || 'backlog',
            estimatedTime: taskInput.estimatedTime,
            tags: taskInput.tags || [],
            createdAt: now,
            updatedAt: now,
          };

          set((state) => {
            state.tasks.push(newTask);
          });

          return id;
        },

        updateTask: (id, updates) => {
          set((state) => {
            const taskIndex = state.tasks.findIndex((t: Task) => t.id === id);
            if (taskIndex !== -1) {
              Object.assign(state.tasks[taskIndex], updates, { updatedAt: new Date() });
            }
          });
        },

        deleteTask: (id) => {
          set((state) => {
            state.tasks = state.tasks.filter((t: Task) => t.id !== id);
            if (state.selectedTaskId === id) {
              state.selectedTaskId = null;
            }
          });
        },

        moveTask: (id, newStatus) => {
          set((state) => {
            const taskIndex = state.tasks.findIndex((t: Task) => t.id === id);
            if (taskIndex !== -1) {
              state.tasks[taskIndex].status = newStatus;
              state.tasks[taskIndex].updatedAt = new Date();
            }
          });
        },

        setSelectedTask: (id) => {
          set({ selectedTaskId: id });
        },

        toggleFocusMode: () => {
          set((state) => {
            state.focusMode = !state.focusMode;
            if (state.focusMode) {
              const inProgressTask = state.tasks.find((t: Task) => t.status === 'in-progress');
              state.selectedTaskId = inProgressTask?.id || null;
            }
          });
        },

        toggleSidebar: () => {
          set((state) => {
            state.sidebarOpen = !state.sidebarOpen;
          });
        },

        setSearchQuery: (query) => {
          set({ searchQuery: query });
        },

        setFilterStatus: (status) => {
          set({ filterStatus: status });
        },

        setFilterPriority: (priority) => {
          set({ filterPriority: priority });
        },

        getTasksByStatus: (status) => {
          return get().tasks.filter((t) => t.status === status);
        },

        getFilteredTasks: () => {
          const state = get();
          return state.tasks.filter((task) => {
            const matchesSearch =
              state.searchQuery === '' ||
              task.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
              task.description?.toLowerCase().includes(state.searchQuery.toLowerCase());

            const matchesStatus =
              state.filterStatus === 'all' || task.status === state.filterStatus;

            const matchesPriority =
              state.filterPriority === 'all' || task.priority === state.filterPriority;

            return matchesSearch && matchesStatus && matchesPriority;
          });
        },
      })),
      {
        name: 'task-storage',
        partialize: (state) => ({
          tasks: state.tasks,
        }),
      }
    ),
    { name: 'TaskStore' }
  )
);
