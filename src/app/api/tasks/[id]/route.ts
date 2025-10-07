import { NextRequest, NextResponse } from 'next/server';
import { readTasks, writeTasks } from '@/utils/fileUtils';
import { UpdateTaskInput } from '@/types/task';

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body: Omit<UpdateTaskInput, 'id'> = await request.json();
    const tasks = readTasks();
    
    const taskIndex = tasks.findIndex(t => t.id === params.id);
    if (taskIndex === -1) {
      return NextResponse.json(
        { error: 'Task not found' },
        { status: 404 }
      );
    }
    
    tasks[taskIndex] = {
      ...tasks[taskIndex],
      ...body,
      updatedAt: new Date().toISOString(),
    };
    
    writeTasks(tasks);
    
    return NextResponse.json(tasks[taskIndex]);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update task' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const tasks = readTasks();
    const filteredTasks = tasks.filter(t => t.id !== params.id);
    
    if (filteredTasks.length === tasks.length) {
      return NextResponse.json(
        { error: 'Task not found' },
        { status: 404 }
      );
    }
    
    writeTasks(filteredTasks);
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete task' },
      { status: 500 }
    );
  }
}

