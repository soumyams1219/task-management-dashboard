# AI Collaboration Log (AILOG)

## Project
- **Project:** Task Management Dashboard (`task-management-dashboard`)
- **Stack:** Next.js `16.5.3` (App Router), React `19.3.1`, TypeScript `^5`, Tailwind CSS `4.3.3`
- **Dates:** 2026-12-18 to 2026-12-19

---

## 1. Objective & Constraints
Build a client-side Task Management Dashboard with:
- Controlled inputs for task `title`, `description`, and `priority` (`low` | `medium` | `high`)
- Manual form validation with field-level error messages (no external form libraries)
- Add, edit, delete, and toggle (`pending` / `completed`) operations
- Live Total, Completed, and Pending task counts
- Task list rendering with `map()` and stable unique keys (`task.id`)
- Immutable array/object updates using spread syntax, `map()`, and `filter()`
- React `useState` and TypeScript types, keeping Next.js Server/Client boundaries clean with no backend or database

---

## 2. Session Log & Prompts

### Phase 1 — Guided Architecture & Incremental Implementation (2026-12-18)
- **User Prompt:** Requested a senior full-stack developer and React mentor walkthrough to build the Task Management Dashboard incrementally, explain each step and data flow, and conclude with five verification questions.
- **AI Actions & Output:**
  1. Inspected project setup (`package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `app/`) and verified Next.js App Router `'use client'` boundary docs in `node_modules/next/dist/docs/`.
  2. Created domain types in `types/task.ts` (`TaskPriority`, `TaskStatus`, `Task`, `TaskFormValues`, `TaskFormErrors`).
  3. Created pure manual validation helpers in `lib/taskValidation.ts` (`validateTaskForm`, `hasValidationErrors`).
  4. Created UI components:
     - `components/TaskStats.tsx` (summary cards driven by derived counts)
     - `components/TaskForm.tsx` (`"use client"`, controlled `useState` inputs, `noValidate`, inline error alerts, edit/create mode)
     - `components/TaskItem.tsx` (task card with priority/status badges and action buttons)
     - `components/TaskList.tsx` (`tasks.map()` with stable `key={task.id}` and empty state)
     - `components/TaskDashboard.tsx` (`"use client"` boundary owning `tasks` and `editingTaskId`, computing derived counts, and performing immutable CRUD updates)
  5. Updated `app/page.tsx` (kept as Server Component mounting `<TaskDashboard />`) and `app/layout.tsx` (updated metadata).
  6. Ran verification checks:
     - `npx tsc --noEmit` — passed
     - `npm run lint` — passed
     - `npm run build` — passed (`/` prerendered as static content)

### Phase 2 — Understanding Check (2026-12-18)
- **User Prompt:** Submitted answers to all five verification questions (Server vs. Client boundary, derived state vs. `useState`, immutable updates, stable `task.id` keys + `TaskForm` `key` remounting, and controlled inputs + `noValidate`).
- **AI Feedback:** Confirmed all five concepts were accurately explained, and noted one codebase-specific detail: `Task` models completion via `status: "pending" | "completed"` rather than a boolean `completed` property.

### Phase 3 — Documentation (2026-12-19)
- **User Prompt:** Requested an updated `README.md` and `AILOG`.
- **AI Actions:**
  - Updated `README.md` with features, validation rules, tech stack, directory structure, data flow, and scripts.
  - Created `AILOG.md` to record prompts, decisions, file changes, and verification results.

---

## 3. Key Technical Decisions & Concepts Practiced
- **Server/Client Boundary:** Kept `app/page.tsx` as a Server Component and placed `"use client"` on `components/TaskDashboard.tsx` (and `components/TaskForm.tsx`) so only interactive code ships client JavaScript.
- **Derived State:** Calculated `totalCount`, `completedCount`, and `pendingCount` directly from `tasks` during render to maintain a single source of truth.
- **Form Reset Without `useEffect`:** Passed `key={editingTask?.id ?? "create"}` to `<TaskForm />` so React cleanly resets controlled `useState` values when switching between creating and editing tasks.
- **Immutable State Updates:** Used `[newTask, ...prevTasks]` for adding, `map()` + object spread for editing/toggling, and `filter()` for deleting.

---

## 4. Files Created / Modified
- `types/task.ts` (created)
- `lib/taskValidation.ts` (created)
- `components/TaskStats.tsx` (created)
- `components/TaskForm.tsx` (created)
- `components/TaskItem.tsx` (created)
- `components/TaskList.tsx` (created)
- `components/TaskDashboard.tsx` (created)
- `app/page.tsx` (modified)
- `app/layout.tsx` (modified)
- `README.md` (modified)
- `AILOG.md` (created)

---

## 5. Verification Status
- `npx tsc --noEmit`: Passed (exit code `0`)
- `npm run lint`: Passed (exit code `0`)
- `npm run build`: Passed (exit code `0`)
- Interactive browser testing via `npm run dev`: Not run in this log; recommended for manual UI verification.

## 6. Learning Outcomes

Through this assignment, I practised:

- Managing component state using React useState.
- Building controlled forms with TypeScript.
- Implementing manual form validation.
- Performing CRUD operations using immutable state updates.
- Passing data and callback functions through props.
- Understanding Next.js Server and Client Components.
- Using map(), filter(), and stable React keys.
- Running TypeScript, ESLint, and production build checks.