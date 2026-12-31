import { panelTitleClass } from "@/components/ui/routineStyles";
import { routinePanelClass } from "@/components/ui/routineStyles";
import Link from "next/link";
import type { ActiveGoalProgress } from "@/types/user";

export function GoalsPanel({ goals }: { goals: ActiveGoalProgress[] }) {
  return (
    <section className={routinePanelClass}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className={panelTitleClass}>Objetivos</h2>
        <Link
          className="text-sm font-medium text-primary hover:underline"
          href="/goals"
        >
          Ver todos
        </Link>
      </div>
      {!goals.length && (
        <p className="mt-4 text-sm text-muted">
          Crea un hábito para ver tus objetivos.
        </p>
      )}
      {goals.map((goal) => (
        <div key={goal.id} className="mt-5 text-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate">{goal.title}</span>
            <b>
              {goal.completed}/{goal.target}
            </b>
          </div>
          <p className="text-xs text-muted mt-1">
            {goal.unit} {goal.periodLabel}
          </p>
          <div
            className="mt-2 h-2 rounded-full bg-[#eeebfc]"
            role="progressbar"
            aria-label={goal.title}
            aria-valuemin={0}
            aria-valuemax={goal.target}
            aria-valuenow={Math.min(goal.completed, goal.target)}
          >
            <div
              className="rounded-full h-full bg-primary"
              style={{
                width:
                  Math.min(
                    (goal.completed / Math.max(1, goal.target)) * 100,
                    100,
                  ) + "%",
              }}
            />
          </div>
        </div>
      ))}
    </section>
  );
}
