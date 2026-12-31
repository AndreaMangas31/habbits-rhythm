"use client";
import { panelTitleClass } from "@/components/ui/routineStyles";
import {
  addActionClass,
  routinePanelClass,
} from "@/components/ui/routineStyles";

import { useState } from "react";
import Link from "next/link";
import { IconPlus } from "@tabler/icons-react";
import { HabitCard } from "@/components/habit";
import type { TodayHabitItem } from "@/types/dashboard";

type TodayHabitsProps = {
  items: TodayHabitItem[];
  pendingId: string | null;
  error: string | null;
  onToggle: (habitId: string) => void;
};

export function TodayHabits({
  items,
  pendingId,
  error,
  onToggle,
}: TodayHabitsProps) {
  const [pendingOnly, setPendingOnly] = useState(false);
  const rows = items.filter((item) => !pendingOnly || !item.completedToday);

  return (
    <section className={routinePanelClass}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
        <h2 className={panelTitleClass}>Hábitos de hoy</h2>
        <div
          className="flex rounded-xl bg-background p-1"
          role="group"
          aria-label="Filtrar hábitos de hoy"
        >
          <button
            type="button"
            className="rounded-lg px-2 py-1.5 text-xs font-medium text-muted aria-pressed:bg-white aria-pressed:text-primary aria-pressed:shadow-sm sm:px-3 sm:text-sm"
            aria-pressed={!pendingOnly}
            onClick={() => setPendingOnly(false)}
          >
            Todos
          </button>
          <button
            type="button"
            className="rounded-lg px-2 py-1.5 text-xs font-medium text-muted aria-pressed:bg-white aria-pressed:text-primary aria-pressed:shadow-sm sm:px-3 sm:text-sm"
            aria-pressed={pendingOnly}
            onClick={() => setPendingOnly(true)}
          >
            Pendientes
          </button>
        </div>
      </div>
      {error && (
        <p role="alert" className="text-red-700">
          {error}
        </p>
      )}
      <div className="divide-y divide-foreground/5">
        {rows.map(({ habit, streak, completedToday }) => (
          <HabitCard
            key={habit.id}
            habit={habit}
            streak={streak}
            checkable
            completedToday={completedToday}
            pending={pendingId === habit.id}
            disabled={pendingId !== null}
            onToggle={() => onToggle(habit.id)}
          />
        ))}
      </div>
      {!rows.length && (
        <p className="py-7 text-muted text-center" role="status">
          {items.length
            ? "¡Todo al día!"
            : "No hay hábitos programados para hoy."}
        </p>
      )}
      <Link className={addActionClass} href="/habits/new">
        <IconPlus size={18} /> Añadir hábito
      </Link>
    </section>
  );
}
