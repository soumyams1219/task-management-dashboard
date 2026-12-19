import type { Task, TaskPriority } from "@/types/task";

interface TaskItemProps {
  task: Task;
  isEditing: boolean;
  onToggleStatus: (id: string) => void;
  onStartEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const PRIORITY_STYLES: Record<TaskPriority, string> = {
  low: "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-900",
  medium:
    "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-900",
  high: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-900",
};

const PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: "Low Priority",
  medium: "Medium Priority",
  high: "High Priority",
};

/**
 * Displays a single task card with status toggle, edit, and delete controls.
 */
export default function TaskItem({
  task,
  isEditing,
  onToggleStatus,
  onStartEdit,
  onDelete,
}: TaskItemProps) {
  const isCompleted = task.status === "completed";

  return (
    <li
      className={`rounded-xl border bg-white p-5 shadow-xs transition dark:bg-zinc-900 ${
        isEditing
          ? "border-indigo-500 ring-2 ring-indigo-500/20"
          : "border-zinc-200 dark:border-zinc-800"
      }`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${PRIORITY_STYLES[task.priority]}`}
            >
              {PRIORITY_LABELS[task.priority]}
            </span>

            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                isCompleted
                  ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                  : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
              }`}
            >
              {isCompleted ? "Completed" : "Pending"}
            </span>
          </div>

          <h3
            className={`text-base font-semibold wrap-break-word ${
              isCompleted
                ? "text-zinc-500 line-through dark:text-zinc-400"
                : "text-zinc-900 dark:text-zinc-50"
            }`}
          >
            {task.title}
          </h3>

          <p
            className={`text-sm leading-relaxed wrap-break-word ${
              isCompleted
                ? "text-zinc-400 dark:text-zinc-500"
                : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            {task.description}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleStatus(task.id)}
            className={`inline-flex cursor-pointer items-center rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
              isCompleted
                ? "border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300 dark:hover:bg-amber-950"
                : "border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-950"
            }`}
          >
            {isCompleted ? "Mark Pending" : "Mark Completed"}
          </button>

          <button
            type="button"
            onClick={() => onStartEdit(task.id)}
            className="inline-flex cursor-pointer items-center rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            Edit
          </button>

          <button
            type="button"
            onClick={() => onDelete(task.id)}
            className="inline-flex cursor-pointer items-center rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 transition hover:bg-red-100 dark:border-red-900/70 dark:bg-red-950/40 dark:text-red-300 dark:hover:bg-red-950"
          >
            Delete
          </button>
        </div>
      </div>
    </li>
  );
}
