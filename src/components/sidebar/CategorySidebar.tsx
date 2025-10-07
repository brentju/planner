'use client';

import { useState } from 'react';
import { Category } from '@/types/category';
import { Button } from '@/components/ui/button';
import { Plus, Edit2, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface CategorySidebarProps {
  categories: Category[];
  selectedCategoryId: string | null;
  onSelectCategory: (categoryId: string | null) => void;
  onEditCategory: (category: Category) => void;
  onDeleteCategory: (categoryId: string) => void;
  onAddCategory: () => void;
  taskCounts: Record<string, { total: number; completed: number }>;
}

export function CategorySidebar({
  categories,
  selectedCategoryId,
  onSelectCategory,
  onEditCategory,
  onDeleteCategory,
  onAddCategory,
  taskCounts,
}: CategorySidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(null);

  const totalTasks = Object.values(taskCounts).reduce((sum, { total }) => sum + total, 0);
  const totalCompleted = Object.values(taskCounts).reduce((sum, { completed }) => sum + completed, 0);

  const handleDeleteConfirm = () => {
    if (categoryToDelete) {
      onDeleteCategory(categoryToDelete.id);
      setCategoryToDelete(null);
    }
  };

  return (
    <div
      className={cn(
        "h-full bg-secondary/50 border-r border-border transition-all duration-300 flex flex-col",
        isCollapsed ? "w-16" : "w-64"
      )}
    >
      <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
        {!isCollapsed && <h2 className="font-semibold text-lg">Categories</h2>}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="h-8 w-8"
        >
          {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-2 min-h-0">
        <button
          onClick={() => onSelectCategory(null)}
          className={cn(
            "w-full text-left p-3 rounded-lg mb-2 transition-all hover:bg-accent",
            selectedCategoryId === null && "bg-accent font-medium"
          )}
        >
          {!isCollapsed && (
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span>All Tasks</span>
                <span className="text-xs text-muted-foreground">
                  {totalCompleted}/{totalTasks}
                </span>
              </div>
              {totalTasks > 0 && (
                <div className="w-full bg-secondary rounded-full h-1.5">
                  <div
                    className="bg-primary h-1.5 rounded-full transition-all"
                    style={{ width: `${(totalCompleted / totalTasks) * 100}%` }}
                  />
                </div>
              )}
            </div>
          )}
          {isCollapsed && (
            <div className="flex items-center justify-center">
              <div className="h-2 w-2 rounded-full bg-foreground" />
            </div>
          )}
        </button>

        {categories.map((category) => {
          const count = taskCounts[category.id] || { total: 0, completed: 0 };
          return (
            <div key={category.id} className="relative group">
              <button
                onClick={() => onSelectCategory(category.id)}
                className={cn(
                  "w-full text-left p-3 rounded-lg mb-2 transition-all hover:bg-accent",
                  selectedCategoryId === category.id && "bg-accent font-medium"
                )}
              >
                {!isCollapsed && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: category.color }}
                        />
                        <span className="truncate">{category.name}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {count.completed}/{count.total}
                      </span>
                    </div>
                    {count.total > 0 && (
                      <div className="w-full bg-secondary rounded-full h-1.5">
                        <div
                          className="h-1.5 rounded-full transition-all"
                          style={{
                            width: `${(count.completed / count.total) * 100}%`,
                            backgroundColor: category.color,
                          }}
                        />
                      </div>
                    )}
                  </div>
                )}
                {isCollapsed && (
                  <div className="flex items-center justify-center">
                    <div
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: category.color }}
                    />
                  </div>
                )}
              </button>

              {!isCollapsed && (
                <div className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        <Edit2 className="h-3 w-3" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onEditCategory(category)}>
                        <Edit2 className="h-4 w-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => setCategoryToDelete(category)}
                        className="text-destructive"
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!isCollapsed && (
        <div className="p-4 border-t border-border flex-shrink-0">
          <Button onClick={onAddCategory} className="w-full" variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Category
          </Button>
        </div>
      )}

      <AlertDialog open={!!categoryToDelete} onOpenChange={(open: boolean) => !open && setCategoryToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the category &quot;{categoryToDelete?.name}&quot;. 
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

