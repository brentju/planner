'use client';

import { useState, useEffect } from 'react';
import { Task } from '@/types/task';
import { Category } from '@/types/category';
import { Header } from '@/components/Header';
import { CategorySidebar } from '@/components/sidebar/CategorySidebar';
import { TaskList } from '@/components/tasks/TaskList';
import { TaskEditorModal } from '@/components/tasks/TaskEditorModal';
import { CategoryEditorModal } from '@/components/sidebar/CategoryEditorModal';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { ToastAction } from '@/components/ui/toast';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  // Load data from API
  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Save to localStorage for instant UX
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('tasks', JSON.stringify(tasks));
      localStorage.setItem('categories', JSON.stringify(categories));
    }
  }, [tasks, categories, isLoading]);

  const loadData = async () => {
    try {
      // Try to load from localStorage first for instant UX
      const cachedTasks = localStorage.getItem('tasks');
      const cachedCategories = localStorage.getItem('categories');
      
      if (cachedTasks && cachedCategories) {
        setTasks(JSON.parse(cachedTasks));
        setCategories(JSON.parse(cachedCategories));
      }

      // Then fetch from API to ensure data is up to date
      const [tasksRes, categoriesRes] = await Promise.all([
        fetch('/api/tasks'),
        fetch('/api/categories'),
      ]);

      if (tasksRes.ok && categoriesRes.ok) {
        const tasksData = await tasksRes.json();
        const categoriesData = await categoriesRes.json();
        setTasks(tasksData);
        setCategories(categoriesData);
      }
    } catch (error) {
      console.error('Failed to load data:', error);
      toast({
        title: 'Error',
        description: 'Failed to load data. Please refresh the page.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveTask = async (taskData: Partial<Task>) => {
    try {
      if (editingTask) {
        // Update existing task
        const response = await fetch(`/api/tasks/${editingTask.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(taskData),
        });

        if (response.ok) {
          const updatedTask = await response.json();
          setTasks(tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
          toast({
            title: 'Success',
            description: 'Task updated successfully.',
          });
        }
      } else {
        // Create new task
        const response = await fetch('/api/tasks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(taskData),
        });

        if (response.ok) {
          const newTask = await response.json();
          setTasks([...tasks, newTask]);
          toast({
            title: 'Success',
            description: 'Task created successfully.',
          });
        }
      }

      setIsTaskModalOpen(false);
      setEditingTask(null);
    } catch (error) {
      console.error('Failed to save task:', error);
      toast({
        title: 'Error',
        description: 'Failed to save task. Please try again.',
        variant: 'destructive',
      });
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    const taskToDelete = tasks.find((t) => t.id === taskId);
    if (!taskToDelete) return;

    // Optimistically remove the task from the UI
    setTasks(tasks.filter((t) => t.id !== taskId));

    // Show toast with undo option
    const { dismiss } = toast({
      title: 'Task deleted',
      description: `Task "${taskToDelete.title}" has been deleted.`,
      action: (
        <ToastAction
          altText="Undo delete"
          onClick={() => {
            // Restore the task
            setTasks((currentTasks) => [...currentTasks, taskToDelete]);
            toast({
              title: 'Task restored',
              description: 'The task has been restored.',
            });
          }}
        >
          Undo
        </ToastAction>
      ),
      duration: 5000,
    });

    // Perform the actual API deletion after a delay
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete task');
      }
    } catch (error) {
      console.error('Failed to delete task:', error);
      // If the API call fails, restore the task
      setTasks((currentTasks) => [...currentTasks, taskToDelete]);
      dismiss();
      toast({
        title: 'Error',
        description: 'Failed to delete task. Please try again.',
        variant: 'destructive',
      });
    }
  };

  const handleStatusChange = async (taskId: string, status: Task['status']) => {
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });

      if (response.ok) {
        const updatedTask = await response.json();
        setTasks(tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
      }
    } catch (error) {
      console.error('Failed to update task status:', error);
      toast({
        title: 'Error',
        description: 'Failed to update task status. Please try again.',
        variant: 'destructive',
      });
    }
  };

  const handleSaveCategory = async (categoryData: Partial<Category>) => {
    try {
      if (editingCategory) {
        // Update existing category
        const response = await fetch(`/api/categories/${editingCategory.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(categoryData),
        });

        if (response.ok) {
          const updatedCategory = await response.json();
          setCategories(categories.map((c) => (c.id === updatedCategory.id ? updatedCategory : c)));
          toast({
            title: 'Success',
            description: 'Category updated successfully.',
          });
        }
      } else {
        // Create new category
        const response = await fetch('/api/categories', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(categoryData),
        });

        if (response.ok) {
          const newCategory = await response.json();
          setCategories([...categories, newCategory]);
          toast({
            title: 'Success',
            description: 'Category created successfully.',
          });
        }
      }

      setIsCategoryModalOpen(false);
      setEditingCategory(null);
    } catch (error) {
      console.error('Failed to save category:', error);
      toast({
        title: 'Error',
        description: 'Failed to save category. Please try again.',
        variant: 'destructive',
      });
    }
  };

  const handleDeleteCategory = async (categoryId: string) => {
    const categoryToDelete = categories.find((c) => c.id === categoryId);
    if (!categoryToDelete) return;

    const affectedTasks = tasks.filter((t) => t.categoryId === categoryId);
    const wasSelected = selectedCategoryId === categoryId;

    // Optimistically remove the category and its tasks from the UI
    setCategories(categories.filter((c) => c.id !== categoryId));
    setTasks(tasks.filter((t) => t.categoryId !== categoryId));
    if (wasSelected) {
      setSelectedCategoryId(null);
    }

    // Show toast with undo option
    const { dismiss } = toast({
      title: 'Category deleted',
      description: `Category "${categoryToDelete.name}" and ${affectedTasks.length} ${affectedTasks.length === 1 ? 'task' : 'tasks'} deleted.`,
      action: (
        <ToastAction
          altText="Undo delete"
          onClick={() => {
            // Restore the category and its tasks
            setCategories((currentCategories) => [...currentCategories, categoryToDelete]);
            setTasks((currentTasks) => [...currentTasks, ...affectedTasks]);
            if (wasSelected) {
              setSelectedCategoryId(categoryId);
            }
            toast({
              title: 'Category restored',
              description: 'The category and its tasks have been restored.',
            });
          }}
        >
          Undo
        </ToastAction>
      ),
      duration: 5000,
    });

    // Perform the actual API deletion
    try {
      const response = await fetch(`/api/categories/${categoryId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete category');
      }
    } catch (error) {
      console.error('Failed to delete category:', error);
      // If the API call fails, restore the category and tasks
      setCategories((currentCategories) => [...currentCategories, categoryToDelete]);
      setTasks((currentTasks) => [...currentTasks, ...affectedTasks]);
      if (wasSelected) {
        setSelectedCategoryId(categoryId);
      }
      dismiss();
      toast({
        title: 'Error',
        description: 'Failed to delete category. Please try again.',
        variant: 'destructive',
      });
    }
  };

  // Filter tasks by selected category
  const filteredTasks = selectedCategoryId
    ? tasks.filter((task) => task.categoryId === selectedCategoryId)
    : tasks;

  // Calculate task counts for each category
  const taskCounts = categories.reduce(
    (acc, category) => {
      const categoryTasks = tasks.filter((t) => t.categoryId === category.id);
      acc[category.id] = {
        total: categoryTasks.length,
        completed: categoryTasks.filter((t) => t.status === 'done').length,
      };
      return acc;
    },
    {} as Record<string, { total: number; completed: number }>
  );

  const selectedCategory = categories.find((c) => c.id === selectedCategoryId);

  return (
    <div className="h-screen flex flex-col">
      <Header />

      <div className="flex-1 flex overflow-hidden">
        <CategorySidebar
          categories={categories}
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={setSelectedCategoryId}
          onEditCategory={(category) => {
            setEditingCategory(category);
            setIsCategoryModalOpen(true);
          }}
          onDeleteCategory={handleDeleteCategory}
          onAddCategory={() => {
            setEditingCategory(null);
            setIsCategoryModalOpen(true);
          }}
          taskCounts={taskCounts}
        />

        <main className="flex-1 overflow-y-auto">
          <div className="container max-w-5xl mx-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold">
                  {selectedCategory ? selectedCategory.name : 'All Tasks'}
                </h2>
                <p className="text-muted-foreground mt-1">
                  {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'}
                </p>
              </div>

              <Button
                onClick={() => {
                  setEditingTask(null);
                  setIsTaskModalOpen(true);
                }}
                size="lg"
              >
                <Plus className="h-5 w-5 mr-2" />
                New Task
              </Button>
            </div>

            <TaskList
              tasks={filteredTasks}
              categories={categories}
              onEditTask={(task) => {
                setEditingTask(task);
                setIsTaskModalOpen(true);
              }}
              onDeleteTask={handleDeleteTask}
              onStatusChange={handleStatusChange}
            />
          </div>
        </main>
      </div>

      <TaskEditorModal
        isOpen={isTaskModalOpen}
        onClose={() => {
          setIsTaskModalOpen(false);
          setEditingTask(null);
        }}
        onSave={handleSaveTask}
        task={editingTask}
        categories={categories}
        defaultCategoryId={selectedCategoryId || undefined}
      />

      <CategoryEditorModal
        isOpen={isCategoryModalOpen}
        onClose={() => {
          setIsCategoryModalOpen(false);
          setEditingCategory(null);
        }}
        onSave={handleSaveCategory}
        category={editingCategory}
      />
    </div>
  );
}

