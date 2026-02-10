export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type Status = 'backlog' | 'todo' | 'in-progress' | 'done';

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  status: Status;
  estimatedTime?: number;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  aiSuggested?: boolean;
  confidence?: number;
}

export interface AIAnalysis {
  suggestedPriority: Priority;
  confidence: number;
  reasoning: string;
}

export interface TaskInput {
  title: string;
  description?: string;
  priority?: Priority;
  status?: Status;
  estimatedTime?: number;
  tags?: string[];
}
