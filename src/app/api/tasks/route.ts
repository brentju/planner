import { NextRequest, NextResponse } from 'next/server';
import { readTasks, writeTasks } from '@/utils/fileUtils';
import { Task, CreateTaskInput } from '@/types/task';

export async function GET() {
  try {
    const tasks = readTasks();
    return NextResponse.json(tasks);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to read tasks' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: CreateTaskInput = await request.json();
    const tasks = readTasks();
    
    const newTask: Task = {
      id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      title: body.title,
      description: body.description || '',
      categoryId: body.categoryId,
      dueDate: body.dueDate,
      points: body.points,
      status: 'todo',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    tasks.push(newTask);
    writeTasks(tasks);
    
    return NextResponse.json(newTask, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create task' },
      { status: 500 }
    );
  }
}

