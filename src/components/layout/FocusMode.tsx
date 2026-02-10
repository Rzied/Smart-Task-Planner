import { memo, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Pause, RotateCcw, Maximize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Task } from '@/types/task';

interface FocusModeProps {
  task: Task | null;
  onClose: () => void;
  onComplete: () => void;
}

export const FocusMode = memo<FocusModeProps>(({ task, onClose, onComplete }) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes
  const [isRunning, setIsRunning] = useState(false);
  const [currentSession, setCurrentSession] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((t) => t - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      setCurrentSession((s) => s + 1);
      // Could add notification here
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleReset = () => {
    setTimeLeft(25 * 60);
    setIsRunning(false);
  };

  const handleComplete = () => {
    onComplete();
    onClose();
  };

  if (!task) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-background"
      >
        {/* Background Blur Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5" />

        {/* Header */}
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="relative flex items-center justify-between px-8 py-4"
        >
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Maximize2 className="h-4 w-4" />
            <span>Focus Mode</span>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
            Exit
          </Button>
        </motion.header>

        {/* Main Content */}
        <div className="relative h-full flex flex-col items-center justify-center px-8">
          {/* Session Counter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-8 text-sm text-muted-foreground"
          >
            Session {currentSession + 1}
          </motion.div>

          {/* Timer */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mb-12"
          >
            <div className="text-8xl font-light tracking-tight tabular-nums">
              {formatTime(timeLeft)}
            </div>
          </motion.div>

          {/* Task Info */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="max-w-2xl w-full text-center mb-12"
          >
            <h2 className="text-2xl font-medium mb-3">{task.title}</h2>
            {task.description && (
              <p className="text-muted-foreground">{task.description}</p>
            )}
          </motion.div>

          {/* Controls */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-4"
          >
            <Button
              size="lg"
              variant={isRunning ? 'outline' : 'default'}
              onClick={() => setIsRunning(!isRunning)}
              className="w-16 h-16 rounded-full"
            >
              {isRunning ? (
                <Pause className="h-6 w-6" />
              ) : (
                <Play className="h-6 w-6 ml-1" />
              )}
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={handleReset}
              className="w-16 h-16 rounded-full"
            >
              <RotateCcw className="h-6 w-6" />
            </Button>

            <Button
              size="lg"
              variant="default"
              onClick={handleComplete}
              className="ml-4 px-8"
            >
              Complete Task
            </Button>
          </motion.div>

          {/* Progress Bar */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-0 left-0 right-0 h-1 bg-muted"
          >
            <div
              className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-1000"
              style={{
                width: `${((25 * 60 - timeLeft) / (25 * 60)) * 100}%`,
              }}
            />
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
});

FocusMode.displayName = 'FocusMode';
