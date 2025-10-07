import fs from 'fs';
import path from 'path';
import { Task } from '@/types/task';
import { Category } from '@/types/category';

const DATA_DIR = path.join(process.cwd(), 'data');
const TASKS_FILE = path.join(DATA_DIR, 'tasks.json');
const CATEGORIES_FILE = path.join(DATA_DIR, 'categories.json');

export interface DataStore {
  tasks: Task[];
  categories: Category[];
}

// Ensure data directory and files exist
function ensureDataFiles() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!fs.existsSync(TASKS_FILE)) {
    fs.writeFileSync(TASKS_FILE, JSON.stringify([], null, 2));
  }

  if (!fs.existsSync(CATEGORIES_FILE)) {
    fs.writeFileSync(CATEGORIES_FILE, JSON.stringify([], null, 2));
  }
}

export function readTasks(): Task[] {
  ensureDataFiles();
  const data = fs.readFileSync(TASKS_FILE, 'utf-8');
  return JSON.parse(data);
}

export function writeTasks(tasks: Task[]): void {
  ensureDataFiles();
  fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2));
}

export function readCategories(): Category[] {
  ensureDataFiles();
  const data = fs.readFileSync(CATEGORIES_FILE, 'utf-8');
  return JSON.parse(data);
}

export function writeCategories(categories: Category[]): void {
  ensureDataFiles();
  fs.writeFileSync(CATEGORIES_FILE, JSON.stringify(categories, null, 2));
}

