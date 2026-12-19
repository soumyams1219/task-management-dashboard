# Task Management Dashboard

An interactive Task Management Dashboard built with **Next.js App Router**, **React**, **TypeScript**, and **Tailwind CSS** using purely client-side state (`useState`)—no backend, database, or external form libraries.

## Features

- **Controlled Form Inputs:** React `useState` manages `title`, `description`, and `priority` (`low`, `medium`, `high`).
- **Manual Form Validation:** Pure validation rules with inline, accessible error messages and `noValidate` to prevent native browser popups from overriding custom feedback:
  - **Title:** Required, 3–80 characters (after trimming)
  - **Description:** Required, 5–300 characters (after trimming)
  - **Priority:** Must be `"low"`, `"medium"`, or `"high"`
- **Full Task CRUD (In-Memory):**
  - Add new tasks (prepended immutably with `[newTask, ...prevTasks]`)
  - Edit existing tasks (populates the form via `key={editingTask?.id ?? "create"}` and updates via `map()`)
  - Toggle task status between `"pending"` and `"completed"` via `map()`
  - Delete tasks via `filter()`
- **Derived Summary Counts:** Displays live **Total Tasks**, **Pending**, and **Completed** counts derived directly from the `tasks` array.
- **Stable Keys:** Renders tasks via `tasks.map()` using each task's unique `task.id` as the React `key`.

## Tech Stack

- **Framework:** Next.js 16.5.3 (App Router, Turbopack)
- **UI Library:** React 19.3.1
- **Language:** TypeScript 5 (`strict` mode)
- **Styling:** Tailwind CSS 4.3.3

## Project Structure

```text
app/
├── layout.tsx              # Root layout and dashboard metadata
├── page.tsx                # Server Component shell mounting TaskDashboard
└── globals.css             # Tailwind CSS v4 imports and theme variables
components/
├── TaskDashboard.tsx       # Client Component boundary owning tasks & editing state
├── TaskForm.tsx            # Controlled add/edit form with manual validation
├── TaskStats.tsx           # Summary cards for total, pending, and completed counts
├── TaskList.tsx            # Task list mapped with stable task.id keys + empty state
└── TaskItem.tsx            # Single task card with toggle, edit, and delete actions
lib/
└── taskValidation.ts       # Pure manual validation helpers (validateTaskForm, hasValidationErrors)
types/
└── task.ts                 # TypeScript types (Task, TaskPriority, TaskStatus, TaskFormValues, TaskFormErrors)
```

## Architecture & Data Flow

1. **Server/Client Boundary:** `app/page.tsx` remains a **Server Component** that renders the static header and layout, delegating interactive state to `components/TaskDashboard.tsx` (`"use client"`).
2. **Single Source of Truth:** `TaskDashboard` holds `tasks` and `editingTaskId` in `useState`. Summary counts (`totalCount`, `completedCount`, `pendingCount`) and `editingTask` are derived on render rather than duplicated in separate state.
3. **One-Way Data Flow:** State and derived values flow down as props (`TaskStats`, `TaskForm`, `TaskList`, `TaskItem`), while user actions flow up via callbacks (`onSubmitTask`, `onToggleStatus`, `onStartEdit`, `onCancelEdit`, `onDelete`).
4. **Immutable Updates:** All task mutations create new array and object references using spread syntax, `Array.prototype.map()`, and `Array.prototype.filter()`.

## Getting Started

Install dependencies (if not already installed) and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Testing and Verification

The following features were tested:

- Adding tasks with valid input.
- Validating empty and short task titles.
- Validating task descriptions.
- Selecting different priority levels.
- Editing existing tasks.
- Marking tasks as completed and pending.
- Deleting individual tasks.
- Checking total, pending and completed counts.
- Verifying form reset after successful submission.
- Checking the empty state after deleting all tasks.

TypeScript verification:

```bash
npx tsc --noEmit
```
## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint checks |
| `npx tsc --noEmit` | Run TypeScript type checking |

> **Note:** Tasks are stored in React component memory (`useState`), so refreshing the page resets the list to its initial starter tasks.
