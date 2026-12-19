interface TaskStatsProps {
  totalCount: number;
  completedCount: number;
  pendingCount: number;
}

interface StatCardConfig {
  label: string;
  value: number;
  accentClass: string;
  badgeClass: string;
}

/**
 * Displays derived task summary counts passed down from the dashboard state.
 */
export default function TaskStats({
  totalCount,
  completedCount,
  pendingCount,
}: TaskStatsProps) {
  const cards: StatCardConfig[] = [
    {
      label: "Total Tasks",
      value: totalCount,
      accentClass: "border-zinc-200 dark:border-zinc-800",
      badgeClass: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
    },
    {
      label: "Pending",
      value: pendingCount,
      accentClass: "border-amber-200/80 dark:border-amber-900/60",
      badgeClass:
        "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
    },
    {
      label: "Completed",
      value: completedCount,
      accentClass: "border-emerald-200/80 dark:border-emerald-900/60",
      badgeClass:
        "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
    },
  ];

  return (
    <section aria-label="Task summary" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`rounded-xl border bg-white p-5 shadow-xs dark:bg-zinc-900 ${card.accentClass}`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
              {card.label}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${card.badgeClass}`}
            >
              Live
            </span>
          </div>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            {card.value}
          </p>
        </div>
      ))}
    </section>
  );
}
