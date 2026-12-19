export type TaskPriority = "low" | "medium" | "high";

export type TaskStatus = "pending" | "completed";

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
}

export interface TaskFormValues {
  title: string;
  description: string;
  priority: TaskPriority;
}

export interface TaskFormErrors {
  title?: string;
  description?: string;
  priority?: string;
}
