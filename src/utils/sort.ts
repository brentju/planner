import { Task } from '@/types/task';

export function sortTasks(tasks: Task[]): Task[] {
  // Separate completed and active tasks
  const activeTasks = tasks.filter(task => task.status !== 'done');
  const completedTasks = tasks.filter(task => task.status === 'done');

  // Sort active tasks by:
  // 1. Due date (ascending)
  // 2. Points (descending)
  const sortedActiveTasks = activeTasks.sort((a, b) => {
    const dateA = new Date(a.dueDate).getTime();
    const dateB = new Date(b.dueDate).getTime();
    
    if (dateA !== dateB) {
      return dateA - dateB;
    }
    
    return b.points - a.points;
  });

  // Sort completed tasks by updated date (most recent first)
  const sortedCompletedTasks = completedTasks.sort((a, b) => {
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
  });

  return [...sortedActiveTasks, ...sortedCompletedTasks];
}

