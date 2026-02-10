import { useHotkeys } from 'react-hotkeys-hook';
import { useTaskStore } from '@/store/taskStore';

export function useKeyboardShortcuts(onNewTask: () => void, onSearch: () => void) {
  const { toggleFocusMode, toggleSidebar } = useTaskStore();

  // New task: Cmd/Ctrl + N
  useHotkeys('mod+n', (e) => {
    e.preventDefault();
    onNewTask();
  }, { enableOnFormTags: true });

  // Focus mode: Cmd/Ctrl + Shift + F
  useHotkeys('mod+shift+f', (e) => {
    e.preventDefault();
    toggleFocusMode();
  });

  // Toggle sidebar: Cmd/Ctrl + \
  useHotkeys('mod+\\', (e) => {
    e.preventDefault();
    toggleSidebar();
  });

  // Search: Cmd/Ctrl + K
  useHotkeys('mod+k', (e) => {
    e.preventDefault();
    onSearch();
  }, { enableOnFormTags: true });

  // Mark task as done when selected: Space (only when not in input)
  useHotkeys('space', (e) => {
    const target = e.target as HTMLElement;
    const isInput = target.tagName === 'INPUT' ||
                   target.tagName === 'TEXTAREA' ||
                   target.contentEditable === 'true';

    if (!isInput) {
      e.preventDefault();
      // This would require tracking selected task - implement as needed
    }
  });
}
