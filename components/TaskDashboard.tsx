"use client";

import { useState } from "react";
import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";
import TaskStats from "@/components/TaskStats";
import type { Task, TaskFormValues } from "@/types/task";

const INITIAL_TASKS: Task[] = [
  {
    id: "task-1",
    title: "Review App Router Server vs Client boundaries",
    description:
      "Confirm app/page.tsx stays a Server Component while interactive state lives inside TaskDashboard.",
    priority: "high",
    status: "completed",
  },
  {
    id: "task-2",
    title: "Practice immutable React state updates",
    description:
      "Test adding, editing, toggling, and deleting tasks without mutating the existing array.",
    priority: "medium",
    status: "pending",
  },
];

/**
 * Interactive Client Component boundary owning task state and CRUD handlers.
 */
export default function TaskDashboard() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  // Derived counts stay in sync automatically because they are computed from `tasks`.
  const totalCount = tasks.length;
  const completedCount = tasks.filter(
    (task) => task.status === "completed"
  ).length;
  const pendingCount = tasks.filter((task) => task.status === "pending").length;

  const editingTask =
    editingTaskId !== null
      ? tasks.find((task) => task.id === editingTaskId) ?? null
      : null;

  function handleSubmitTask(values: TaskFormValues) {
    if (editingTaskId !== null) {
      // Immutable edit: map() returns a new array and spread copies the updated task.
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === editingTaskId
            ? {
                ...task,
                title: values.title,
                description: values.description,
                priority: values.priority,
              }
            : task
        )
      );
      setEditingTaskId(null);
      return;
    }

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: values.title,
      description: values.description,
      priority: values.priority,
      status: "pending",
    };

    // Immutable add: spread creates a new array with the new task prepended.
    setTasks((prevTasks) => [newTask, ...prevTasks]);
  }

  function handleToggleStatus(id: string) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === "completed" ? "pending" : "completed",
            }
          : task
      )
    );
  }

  function handleStartEdit(id: string) {
    setEditingTaskId(id);
  }

  function handleCancelEdit() {
    setEditingTaskId(null);
  }

  function handleDeleteTask(id: string) {
    // Immutable delete: filter() creates a new array excluding the deleted task ID.
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    if (editingTaskId === id) {
      setEditingTaskId(null);
    }
  }

  return (
    <div className="space-y-8">
      <TaskStats
        totalCount={totalCount}
        completedCount={completedCount}
        pendingCount={pendingCount}
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <TaskForm
            key={editingTask?.id ?? "create"}
            editingTask={editingTask}
            onSubmitTask={handleSubmitTask}
            onCancelEdit={handleCancelEdit}
          />
        </div>

        <div className="lg:col-span-7">
          <TaskList
            tasks={tasks}
            editingTaskId={editingTaskId}
            onToggleStatus={handleToggleStatus}
            onStartEdit={handleStartEdit}
            onDelete={handleDeleteTask}
          />
        </div>
      </div>
    </div>
  );
}
