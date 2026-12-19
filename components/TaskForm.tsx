"use client";

import { useState, type FormEvent } from "react";
import { hasValidationErrors, validateTaskForm } from "@/lib/taskValidation";
import type {
  Task,
  TaskFormErrors,
  TaskFormValues,
  TaskPriority,
} from "@/types/task";

interface TaskFormProps {
  editingTask: Task | null;
  onSubmitTask: (values: TaskFormValues) => void;
  onCancelEdit: () => void;
}

const PRIORITY_OPTIONS: { value: TaskPriority; label: string }[] = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

/**
 * Controlled form for creating a new task or editing an existing one.
 * Uses `key` in the parent so switching between tasks resets initial state cleanly.
 */
export default function TaskForm({
  editingTask,
  onSubmitTask,
  onCancelEdit,
}: TaskFormProps) {
  const [title, setTitle] = useState<string>(editingTask?.title ?? "");
  const [description, setDescription] = useState<string>(
    editingTask?.description ?? ""
  );
  const [priority, setPriority] = useState<TaskPriority>(
    editingTask?.priority ?? "medium"
  );
  const [errors, setErrors] = useState<TaskFormErrors>({});

  const isEditing = editingTask !== null;

  function clearFieldError(field: keyof TaskFormErrors) {
    if (!errors[field]) return;
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const candidateValues: TaskFormValues = {
      title,
      description,
      priority,
    };

    const validationErrors = validateTaskForm(candidateValues);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    onSubmitTask({
      title: candidateValues.title.trim(),
      description: candidateValues.description.trim(),
      priority: candidateValues.priority,
    });

    if (!isEditing) {
      setTitle("");
      setDescription("");
      setPriority("medium");
    }
    setErrors({});
  }

  return (
    <section
      aria-labelledby="task-form-heading"
      className="rounded-xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900"
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2
            id="task-form-heading"
            className="text-lg font-semibold text-zinc-900 dark:text-zinc-50"
          >
            {isEditing ? "Edit Task" : "Create New Task"}
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            {isEditing
              ? "Update the selected task details and save your changes."
              : "Fill out the fields below to add a task to your dashboard."}
          </p>
        </div>

        {isEditing && (
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
            Editing mode
          </span>
        )}
      </div>

      {/* noValidate prevents native browser tooltips from hiding our manual error messages */}
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="task-title"
            className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
          >
            Title
          </label>
          <input
            id="task-title"
            name="title"
            type="text"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              clearFieldError("title");
            }}
            placeholder="e.g., Implement dashboard filters"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? "task-title-error" : undefined}
            className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2 text-sm text-zinc-900 outline-none transition focus:ring-2 dark:bg-zinc-950 dark:text-zinc-100 ${
              errors.title
                ? "border-red-500 focus:ring-red-500/20"
                : "border-zinc-300 focus:border-indigo-500 focus:ring-indigo-500/20 dark:border-zinc-700"
            }`}
          />
          {errors.title && (
            <p
              id="task-title-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
            >
              {errors.title}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="task-description"
            className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
          >
            Description
          </label>
          <textarea
            id="task-description"
            name="description"
            rows={3}
            value={description}
            onChange={(event) => {
              setDescription(event.target.value);
              clearFieldError("description");
            }}
            placeholder="Describe what needs to be done and any acceptance criteria..."
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description ? "task-description-error" : undefined
            }
            className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2 text-sm text-zinc-900 outline-none transition focus:ring-2 dark:bg-zinc-950 dark:text-zinc-100 ${
              errors.description
                ? "border-red-500 focus:ring-red-500/20"
                : "border-zinc-300 focus:border-indigo-500 focus:ring-indigo-500/20 dark:border-zinc-700"
            }`}
          />
          {errors.description && (
            <p
              id="task-description-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
            >
              {errors.description}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="task-priority"
            className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
          >
            Priority
          </label>
          <select
            id="task-priority"
            name="priority"
            value={priority}
            onChange={(event) => {
              setPriority(event.target.value as TaskPriority);
              clearFieldError("priority");
            }}
            aria-invalid={Boolean(errors.priority)}
            aria-describedby={
              errors.priority ? "task-priority-error" : undefined
            }
            className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2 text-sm text-zinc-900 outline-none transition focus:ring-2 dark:bg-zinc-950 dark:text-zinc-100 ${
              errors.priority
                ? "border-red-500 focus:ring-red-500/20"
                : "border-zinc-300 focus:border-indigo-500 focus:ring-indigo-500/20 dark:border-zinc-700"
            }`}
          >
            {PRIORITY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.priority && (
            <p
              id="task-priority-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
            >
              {errors.priority}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            {isEditing ? "Save Changes" : "Add Task"}
          </button>

          {isEditing && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
