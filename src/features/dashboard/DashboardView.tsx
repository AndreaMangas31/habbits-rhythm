"use client";
import {
  primaryActionClass,
  routineGridClass,
  routinePageClass,
} from "@/components/ui/routineStyles";

import Link from "next/link";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { IconPlus, IconSunFilled } from "@tabler/icons-react";
import { Skeleton } from "@/components/ui";
import { useDashboard } from "./useDashboard";
import { DaySummary } from "./DaySummary";
import { TodayHabits } from "./TodayHabits";
import { UpcomingHabits } from "./UpcomingHabits";
import { ActivityPanel } from "./ActivityPanel";
import { ConsistencyPanel } from "./ConsistencyPanel";
import { GoalsPanel } from "./GoalsPanel";

export function DashboardView() {
  const { data, loading, error, toggleToday, pendingId, refresh } =
    useDashboard();

  if (loading && !data) {
    return (
      <div
        className={routinePageClass}
        role="status"
        aria-label="Cargando tu rutina"
      >
        <Skeleton className="h-48 rounded-3xl" />
        <Skeleton className="h-96 mt-6 rounded-3xl" />
      </div>
    );
  }
  if (!data) {
    return (
      <div className={routinePageClass}>
        <p role="alert">{error}</p>
        <button className={primaryActionClass} onClick={refresh}>
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <main className={routinePageClass}>
      <header className="flex flex-wrap items-center justify-between gap-3 mb-5 md:mb-7">
        <div>
          <h1 className="mb-1 text-[clamp(1.7rem,2.4vw,2.25rem)] font-bold leading-tight tracking-tight">
            Hola{" "}
            <IconSunFilled
              className="inline text-[#ffb744] align-[-.12em]"
              size="1em"
              aria-hidden
            />
          </h1>
          <p className="text-muted first-letter:uppercase">
            {format(new Date(), "EEEE, d 'de' MMMM", { locale: es })}
          </p>
        </div>
        <Link href="/habits/new" className={primaryActionClass}>
          <IconPlus size={21} /> Nuevo hábito
        </Link>
      </header>
      <DaySummary
        done={data.todayHabits.filter((item) => item.completedToday).length}
        total={data.todayHabits.length}
      />
      <div className={routineGridClass}>
        <div className="min-w-0 space-y-5">
          <TodayHabits
            items={data.todayHabits}
            pendingId={pendingId}
            error={error}
            onToggle={(id) => void toggleToday(id)}
          />
          <UpcomingHabits habits={data.upcomingHabits ?? []} />
        </div>
        <div className="min-w-0 space-y-5">
          <ActivityPanel trend={data.trend} />
          <ConsistencyPanel heatmap={data.heatmap} />
          <GoalsPanel goals={data.goals} />
        </div>
      </div>
    </main>
  );
}
