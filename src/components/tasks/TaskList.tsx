'use client';

import { Task } from '@/types/task';
import { Category } from '@/types/category';
import { TaskCard } from './TaskCard';
import { sortTasks } from '@/utils/sort';

interface TaskListProps {
  tasks: Task[];
  categories: Category[];
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onStatusChange: (taskId: string, status: Task['status']) => void;
}

export function TaskList({
  tasks,
  categories,
  onEditTask,
  onDeleteTask,
  onStatusChange,
}: TaskListProps) {
  const sortedTasks = sortTasks(tasks);

  if (sortedTasks.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-muted-foreground">
        <p>No tasks found. Create your first task to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {sortedTasks.map((task) => {
        const category = categories.find((c) => c.id === task.categoryId);
        return (
          <TaskCard
            key={task.id}
            task={task}
            category={category}
            onEdit={onEditTask}
            onDelete={onDeleteTask}
            onStatusChange={onStatusChange}
          />
        );
      })}
    </div>
  );
}

