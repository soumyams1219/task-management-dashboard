import TaskItem from "@/components/TaskItem";
import type { Task } from "@/types/task";

interface TaskListProps {
  tasks: Task[];
  editingTaskId: string | null;
  onToggleStatus: (id: string) => void;
  onStartEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

/**
 * Renders the list of tasks using map() with stable unique task.id keys.
 */
export default function TaskList({
  tasks,
  editingTaskId,
  onToggleStatus,
  onStartEdit,
  onDelete,
}: TaskListProps) {
  return (
    <section aria-labelledby="task-list-heading" className="space-y-4">
      <div className="flex items-center justify-between">
        <h2
          id="task-list-heading"
          className="text-lg font-semibold text-zinc-900 dark:text-zinc-50"
        >
          Tasks ({tasks.length})
        </h2>
      </div>

      {tasks.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-300 bg-white p-10 text-center dark:border-zinc-700 dark:bg-zinc-900">
          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            No tasks yet
          </p>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Use the form to add your first task and track its progress here.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              isEditing={task.id === editingTaskId}
              onToggleStatus={onToggleStatus}
              onStartEdit={onStartEdit}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
