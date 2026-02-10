import { useState, useCallback } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  KeyboardSensor,
} from '@dnd-kit/core';
import { AnimatePresence } from 'framer-motion';
import { useHotkeys } from 'react-hotkeys-hook';
import { TaskColumn } from './components/task/TaskColumn';
import { TaskForm } from './components/task/TaskForm';
import { FocusMode } from './components/layout/FocusMode';
import { Header } from './components/layout/Header';
import {
  Dialog,
  DialogContent,
} from './components/ui/dialog';
import { useTaskStore } from './store/taskStore';
import type { Task, TaskInput, Status } from './types/task';
import { TaskCard } from './components/task/TaskCard';

const COLUMNS: { id: Status; title: string }[] = [
  { id: 'backlog', title: 'Backlog' },
  { id: 'todo', title: 'To Do' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'done', title: 'Done' },
];

function App() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();
  const [showShortcuts, setShowShortcuts] = useState(false);

  const {
    tasks,
    selectedTaskId,
    focusMode,
    searchQuery,
    getTasksByStatus,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    setSelectedTask,
    toggleFocusMode,
    setSearchQuery,
  } = useTaskStore();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor)
  );

  // Keyboard shortcuts
  useHotkeys('cmd+n, ctrl+n', (e) => {
    e.preventDefault();
    setEditingTask(undefined);
    setIsFormOpen(true);
  });

  useHotkeys('cmd+shift+f, ctrl+shift+f', (e) => {
    e.preventDefault();
    const inProgressTask = tasks.find(t => t.status === 'in-progress');
    if (inProgressTask) {
      setSelectedTask(inProgressTask.id);
      toggleFocusMode();
    }
  });

  useHotkeys('escape', () => {
    if (showShortcuts) setShowShortcuts(false);
    if (isFormOpen) setIsFormOpen(false);
    if (focusMode) toggleFocusMode();
  });

  const handleDragStart = useCallback((event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  }, []);

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (over && active.id !== over.id) {
      const newStatus = over.id as Status;
      moveTask(active.id as string, newStatus);
    }
  }, [moveTask]);

  const handleNewTask = useCallback(() => {
    setEditingTask(undefined);
    setIsFormOpen(true);
  }, []);

  const handleEditTask = useCallback((task: Task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  }, []);

  const handleDeleteTask = useCallback((taskId: string) => {
    if (confirm('Are you sure you want to delete this task?')) {
      deleteTask(taskId);
    }
  }, [deleteTask]);

  const handleStatusChange = useCallback((taskId: string, newStatus: Status) => {
    moveTask(taskId, newStatus);
  }, [moveTask]);

  const handleFormSubmit = useCallback((data: TaskInput) => {
    if (editingTask) {
      updateTask(editingTask.id, data);
    } else {
      addTask(data);
    }
    setIsFormOpen(false);
    setEditingTask(undefined);
  }, [editingTask, addTask, updateTask]);

  const handleFormCancel = useCallback(() => {
    setIsFormOpen(false);
    setEditingTask(undefined);
  }, []);

  const handleTaskSelect = useCallback((taskId: string) => {
    setSelectedTask(taskId);
  }, [setSelectedTask]);

  const handleFocusModeClose = useCallback(() => {
    toggleFocusMode();
  }, [toggleFocusMode]);

  const handleFocusModeComplete = useCallback(() => {
    if (selectedTaskId) {
      moveTask(selectedTaskId, 'done');
    }
  }, [selectedTaskId, moveTask]);

  const activeTask = activeId ? tasks.find(t => t.id === activeId) : null;
  const selectedTask = selectedTaskId ? tasks.find(t => t.id === selectedTaskId) : null;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="min-h-screen bg-background">
        {/* Header */}
        <Header
          onNewTask={handleNewTask}
          onSearch={setSearchQuery}
          searchQuery={searchQuery}
          showShortcuts={showShortcuts}
          onToggleShortcuts={() => setShowShortcuts(!showShortcuts)}
        />

        {/* Main Board */}
        <main className="p-6 h-[calc(100vh-73px)]">
          <div className="grid grid-cols-4 gap-4 h-full">
            {COLUMNS.map((column) => (
              <TaskColumn
                key={column.id}
                status={column.id}
                title={column.title}
                tasks={getTasksByStatus(column.id)}
                onAddTask={handleNewTask}
                onEditTask={handleEditTask}
                onDeleteTask={handleDeleteTask}
                onStatusChange={handleStatusChange}
                onTaskSelect={handleTaskSelect}
                selectedTaskId={selectedTaskId}
              />
            ))}
          </div>
        </main>

        {/* Task Form Dialog */}
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <TaskForm
              task={editingTask}
              onSubmit={handleFormSubmit}
              onCancel={handleFormCancel}
            />
          </DialogContent>
        </Dialog>

        {/* Focus Mode */}
        <AnimatePresence>
          {focusMode && selectedTask && (
            <FocusMode
              task={selectedTask}
              onClose={handleFocusModeClose}
              onComplete={handleFocusModeComplete}
            />
          )}
        </AnimatePresence>

        {/* Drag Overlay */}
        <DragOverlay>
          {activeTask && (
            <TaskCard
              task={activeTask}
              onEdit={() => {}}
              onDelete={() => {}}
              onStatusChange={() => {}}
            />
          )}
        </DragOverlay>
      </div>
    </DndContext>
  );
}

export default App;
