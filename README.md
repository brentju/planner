# 📋 Daily Task Dashboard

A modern, beautiful task management dashboard built with Next.js, TypeScript, and TailwindCSS. Features a collapsible sidebar for categories, sortable task cards, and a clean ChatGPT-inspired UI.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14.x-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)

## ✨ Features

- 🎨 **Modern UI**: Clean, dark-themed interface inspired by ChatGPT
- 📁 **Category Management**: Create, edit, and delete custom categories with color coding
- ✅ **Task Management**: Full CRUD operations for tasks with status tracking (todo/in progress/done)
- 🔍 **Smart Filtering**: Filter tasks by category with one click
- 📊 **Progress Tracking**: Visual progress bars for each category
- 🎯 **Priority Sorting**: Automatic sorting by due date and workload points
- 📅 **Date Management**: Intuitive date picker for due dates
- 🌓 **Theme Toggle**: Switch between dark and light modes
- 💾 **Local Caching**: localStorage for instant UX before server responds
- 🎭 **Smooth Animations**: Polished transitions and hover states
- 📱 **Responsive**: Works beautifully on all screen sizes

## 🚀 Quick Start

### Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm

### Installation

1. **Navigate to the project directory**:
   ```bash
   cd daily-task-dashboard
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

That's it! 🎉 The app will automatically create the necessary data files and load seed data on first run.

## 📁 Project Structure

```
daily-task-dashboard/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API routes
│   │   │   ├── tasks/         # Task CRUD endpoints
│   │   │   └── categories/    # Category CRUD endpoints
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout with theme provider
│   │   └── page.tsx           # Main dashboard page
│   ├── components/            # React components
│   │   ├── ui/               # Shadcn/UI components
│   │   ├── sidebar/          # Sidebar components
│   │   │   ├── CategorySidebar.tsx
│   │   │   └── CategoryEditorModal.tsx
│   │   ├── tasks/            # Task components
│   │   │   ├── TaskCard.tsx
│   │   │   ├── TaskList.tsx
│   │   │   └── TaskEditorModal.tsx
│   │   ├── Header.tsx        # App header with theme toggle
│   │   └── ThemeProvider.tsx # Theme context provider
│   ├── lib/                   # Utility libraries
│   │   └── utils.ts          # Common utilities
│   ├── types/                 # TypeScript definitions
│   │   ├── task.ts
│   │   └── category.ts
│   ├── utils/                 # App utilities
│   │   ├── sort.ts           # Task sorting logic
│   │   └── fileUtils.ts      # File-based storage utilities
│   └── hooks/                 # Custom React hooks
│       └── use-toast.ts      # Toast notification hook
├── data/                      # JSON data storage
│   ├── tasks.json            # Tasks data
│   └── categories.json       # Categories data
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## 🎯 Usage

### Managing Categories

1. **View Categories**: All categories appear in the left sidebar with progress bars
2. **Add Category**: Click "Add Category" at the bottom of the sidebar
3. **Edit Category**: Hover over a category and click the edit icon
4. **Delete Category**: Use the dropdown menu on a category (⚠️ deletes all tasks in that category)
5. **Filter by Category**: Click any category to view only its tasks

### Managing Tasks

1. **Create Task**: Click the "New Task" button in the top right
2. **Edit Task**: Click the edit icon on any task card
3. **Change Status**: Use the status dropdown on hover (todo/in progress/done)
4. **Delete Task**: Click the trash icon on any task card
5. **View Details**: All task information is displayed on the card

### Task Properties

- **Title**: Brief description of the task
- **Description**: Optional detailed notes
- **Category**: Which category the task belongs to
- **Due Date**: When the task should be completed
- **Points**: Workload estimate (1-100)
- **Status**: Current state (todo/in progress/done)

### Sorting Logic

Tasks are automatically sorted by:
1. **Status**: Active tasks first, completed tasks last
2. **Due Date**: Earliest due date first (for active tasks)
3. **Points**: Highest points first (as tiebreaker)

## 🎨 Design Features

### ChatGPT-Inspired UI

- **Collapsible Sidebar**: Clean, space-efficient navigation
- **Full-Width Cards**: Task cards span the content area for easy reading
- **Modern Typography**: Clear hierarchy and readable fonts
- **Smooth Animations**: Transitions on hover, expand, and state changes
- **Dark Theme Default**: Easy on the eyes with light mode option

### Visual Indicators

- 🔴 **Overdue Tasks**: Highlighted in red
- 🟠 **Due Today**: Highlighted in orange
- 📊 **Progress Bars**: Visual completion status for each category
- 🎨 **Color-Coded Categories**: Each category has a unique color

## 🔧 API Endpoints

### Tasks

- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/[id]` - Update a task
- `DELETE /api/tasks/[id]` - Delete a task

### Categories

- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create a new category
- `PUT /api/categories/[id]` - Update a category
- `DELETE /api/categories/[id]` - Delete a category (and its tasks)

## 🗄️ Data Persistence

Currently using **file-based JSON storage** in the `data/` directory:
- Simple and portable
- No database setup required
- Perfect for development and small deployments
- Automatic file creation on first run

### Seed Data

The app comes with example data:
- 3 categories (Classes, Recruiting, Life)
- 6 sample tasks across different statuses
- Realistic dates and point values

## 🚀 Migration to Database

The codebase is structured for easy database migration. Here's how:

### Option 1: PostgreSQL with Prisma

1. **Install Prisma**:
   ```bash
   npm install @prisma/client
   npm install -D prisma
   ```

2. **Initialize Prisma**:
   ```bash
   npx prisma init
   ```

3. **Create Schema** (`prisma/schema.prisma`):
   ```prisma
   model Category {
     id        String   @id @default(cuid())
     name      String
     color     String
     createdAt DateTime @default(now())
     updatedAt DateTime @updatedAt
     tasks     Task[]
   }

   model Task {
     id          String   @id @default(cuid())
     title       String
     description String?
     categoryId  String
     category    Category @relation(fields: [categoryId], references: [id], onDelete: Cascade)
     dueDate     DateTime
     points      Int
     status      String
     createdAt   DateTime @default(now())
     updatedAt   DateTime @updatedAt
   }
   ```

4. **Update API Routes**: Replace `fileUtils` imports with Prisma client calls
5. **Migrate**: Run `npx prisma migrate dev`

### Option 2: MongoDB with Mongoose

1. **Install Mongoose**:
   ```bash
   npm install mongoose
   ```

2. **Create Models** (`src/models/`):
   ```typescript
   // category.model.ts
   import mongoose from 'mongoose';

   const categorySchema = new mongoose.Schema({
     name: String,
     color: String,
   }, { timestamps: true });

   export default mongoose.models.Category || mongoose.model('Category', categorySchema);
   ```

3. **Update API Routes**: Replace `fileUtils` with Mongoose queries
4. **Connect**: Add MongoDB connection string to `.env.local`

### Option 3: Supabase

1. **Install Supabase Client**:
   ```bash
   npm install @supabase/supabase-js
   ```

2. **Create Tables**: Use Supabase dashboard to create tables matching your types
3. **Update API Routes**: Replace `fileUtils` with Supabase client calls
4. **Add Credentials**: Add Supabase URL and key to `.env.local`

### Migration Checklist

- [ ] Choose database solution
- [ ] Install dependencies
- [ ] Create database schema/tables
- [ ] Update `/utils/fileUtils.ts` or create new database utilities
- [ ] Update API routes in `/app/api/`
- [ ] Test all CRUD operations
- [ ] Migrate existing data if needed
- [ ] Update README with database instructions

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Components**: Shadcn/UI (Radix UI primitives)
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Theme**: next-themes

### Code Organization

- **Types First**: Strong TypeScript typing throughout
- **Component Modularity**: Small, focused components
- **API Separation**: Clean API layer for easy database swap
- **Client-Side State**: React hooks with localStorage caching
- **Server Actions Ready**: Can easily add Next.js server actions

## 📝 Customization

### Adding New Task Fields

1. Update `Task` interface in `/types/task.ts`
2. Update API routes in `/app/api/tasks/`
3. Add fields to `TaskEditorModal.tsx`
4. Display in `TaskCard.tsx`

### Changing Colors

Edit the CSS variables in `/app/globals.css`:
```css
:root {
  --primary: 221.2 83.2% 53.3%;
  /* ... other variables ... */
}
```

### Modifying Sort Logic

Update the `sortTasks` function in `/utils/sort.ts`.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Acknowledgments

- UI inspired by ChatGPT's clean interface
- Built with amazing open-source tools
- Shadcn/UI for beautiful component primitives

---

**Built with ❤️ using Next.js and TypeScript**

For questions or issues, please open an issue on GitHub.

