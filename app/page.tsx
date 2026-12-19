import TaskDashboard from "@/components/TaskDashboard";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="mb-8 space-y-2 border-b border-zinc-200 pb-6 dark:border-zinc-800">
          <p className="text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
            Next.js App Router + React State
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Task Management Dashboard
          </h1>
          <p className="max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
            Create, validate, edit, complete, and remove tasks using controlled
            inputs and immutable React state updates.
          </p>
        </header>

        <TaskDashboard />
      </main>
    </div>
  );
}
