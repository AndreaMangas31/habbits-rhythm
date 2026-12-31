import { panelTitleClass } from "@/components/ui/routineStyles";
import { routinePanelClass } from "@/components/ui/routineStyles";
import Link from "next/link";
import { format, parseISO } from "date-fns";
import { es } from "date-fns/locale";
import type { HeatmapDay } from "@/types/dashboard";

const intensityColors = [
  "#f2f1f8",
  "#ded8ff",
  "#bdb3ff",
  "#9786fa",
  "#6854e9",
] as const;

export function ConsistencyPanel({ heatmap }: { heatmap: HeatmapDay[] }) {
  return (
    <section className={routinePanelClass}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className={panelTitleClass}>Constancia</h2>
        <Link
          className="text-sm font-medium text-primary hover:underline"
          href="/calendar"
        >
          Calendario
        </Link>
      </div>
      <p className="text-sm text-muted mt-1">Últimos 30 días</p>
      <div className="mt-4 grid grid-cols-10 gap-1.5 sm:gap-2">
        {heatmap.map((day) => {
          const date = parseISO(day.date);
          const label = `${format(date, "d MMM", { locale: es })} · ${day.count} completados`;
          return (
            <span
              key={day.date}
              className="grid aspect-square place-items-center rounded-md text-xs font-medium text-[#31265c] data-[dark=true]:text-white"
              data-dark={day.level === 4}
              style={{ background: intensityColors[day.level] }}
              title={label}
              aria-label={label}
            >
              {format(date, "d")}
            </span>
          );
        })}
      </div>
    </section>
  );
}
