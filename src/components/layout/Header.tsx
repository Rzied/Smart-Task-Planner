import { memo } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Settings, Keyboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface HeaderProps {
  onNewTask?: () => void;
  onSearch?: (query: string) => void;
  searchQuery?: string;
  showShortcuts?: boolean;
  onToggleShortcuts?: () => void;
}

export const Header = memo<HeaderProps>(({
  onNewTask,
  onSearch,
  searchQuery = '',
  showShortcuts = false,
  onToggleShortcuts,
}) => {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="flex items-center justify-between px-6 py-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10"
    >
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
          <span className="text-white font-bold text-sm">ST</span>
        </div>
        <h1 className="font-semibold text-lg">Smart Task Planner</h1>
      </div>

      {/* Search */}
      <div className="flex-1 max-w-md mx-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search tasks... (⌘K)"
            value={searchQuery}
            onChange={(e) => onSearch?.(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <Button
          size="sm"
          variant="ghost"
          onClick={onToggleShortcuts}
          className={cn(
            'transition-all duration-200',
            showShortcuts && 'bg-accent'
          )}
        >
          <Keyboard className="h-4 w-4" />
        </Button>
        <Button size="sm" variant="ghost">
          <Settings className="h-4 w-4" />
        </Button>
        <Button size="sm" onClick={onNewTask}>
          <Plus className="h-4 w-4 mr-1" />
          New Task
        </Button>
      </div>

      {/* Keyboard Shortcuts Panel */}
      {showShortcuts && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute top-16 right-6 w-64 p-4 bg-popover border rounded-lg shadow-lg"
        >
          <h3 className="font-medium text-sm mb-3">Keyboard Shortcuts</h3>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-muted-foreground">New Task</span>
              <kbd className="px-2 py-0.5 rounded bg-muted">⌘N</kbd>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Focus Mode</span>
              <kbd className="px-2 py-0.5 rounded bg-muted">⌘⇧F</kbd>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Toggle Sidebar</span>
              <kbd className="px-2 py-0.5 rounded bg-muted">⌘\</kbd>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Search</span>
              <kbd className="px-2 py-0.5 rounded bg-muted">⌘K</kbd>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
});

Header.displayName = 'Header';
