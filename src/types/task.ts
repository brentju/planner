export interface Task {
  id: string;
  title: string;
  description?: string;
  categoryId: string;
  dueDate: string; // ISO date
  points: number; // workload estimate
  status: 'todo' | 'in_progress' | 'done';
  createdAt: string;
  updatedAt: string;
}

export type TaskStatus = Task['status'];

export interface CreateTaskInput {
  title: string;
  description?: string;
  categoryId: string;
  dueDate: string;
  points: number;
}

export interface UpdateTaskInput {
  id: string;
  title?: string;
  description?: string;
  categoryId?: string;
  dueDate?: string;
  points?: number;
  status?: TaskStatus;
}

