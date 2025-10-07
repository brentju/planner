import { NextRequest, NextResponse } from 'next/server';
import { readCategories, writeCategories, readTasks, writeTasks } from '@/utils/fileUtils';
import { UpdateCategoryInput } from '@/types/category';

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body: Omit<UpdateCategoryInput, 'id'> = await request.json();
    const categories = readCategories();
    
    const categoryIndex = categories.findIndex(c => c.id === params.id);
    if (categoryIndex === -1) {
      return NextResponse.json(
        { error: 'Category not found' },
        { status: 404 }
      );
    }
    
    categories[categoryIndex] = {
      ...categories[categoryIndex],
      ...body,
      updatedAt: new Date().toISOString(),
    };
    
    writeCategories(categories);
    
    return NextResponse.json(categories[categoryIndex]);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update category' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const categories = readCategories();
    const filteredCategories = categories.filter(c => c.id !== params.id);
    
    if (filteredCategories.length === categories.length) {
      return NextResponse.json(
        { error: 'Category not found' },
        { status: 404 }
      );
    }
    
    // Also delete all tasks in this category
    const tasks = readTasks();
    const filteredTasks = tasks.filter(t => t.categoryId !== params.id);
    writeTasks(filteredTasks);
    
    writeCategories(filteredCategories);
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete category' },
      { status: 500 }
    );
  }
}

