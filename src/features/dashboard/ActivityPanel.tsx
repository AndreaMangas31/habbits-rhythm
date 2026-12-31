"use client";
import { panelTitleClass } from "@/components/ui/routineStyles";
import { routinePanelClass } from "@/components/ui/routineStyles";

import { useState } from "react";
import { format, parseISO } from "date-fns";
import { es } from "date-fns/locale";
import { IconChevronDown } from "@tabler/icons-react";
import type { TrendPoint } from "@/types/dashboard";

export function ActivityPanel({ trend }: { trend: TrendPoint[] }) {
  const [period, setPeriod] = useState<7 | 30>(7);
  const points = trend.slice(-period);
  const total = points.reduce((sum, point) => sum + point.total, 0);
  const count = points.reduce((sum, point) => sum + point.completed, 0);
  const percentage = total ? Math.round((count / total) * 100) : 0;

  return (
    <section className={routinePanelClass}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className={panelTitleClass}>Actividad</h2>
        <div className="relative">
          <select
            aria-label="Periodo de actividad"
            className="appearance-none rounded-xl border border-foreground/10 bg-surface py-2 pl-3 pr-7 text-sm text-muted"
            value={period}
            onChange={(event) =>
              setPeriod(event.target.value === "30" ? 30 : 7)
            }
          >
            <option value="7">Últimos 7 días</option>
            <option value="30">Últimos 30 días</option>
          </select>
          <IconChevronDown
            className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-muted"
            size={16}
            aria-hidden
          />
        </div>
      </div>
      <div className="mt-4 flex items-baseline gap-2">
        <strong className="text-[1.8rem] tracking-tight">{percentage}%</strong>
        <span className="text-sm text-muted">de objetivos cumplidos</span>
      </div>
      <div
        className="mt-4 flex justify-between"
        style={{ gap: period === 7 ? "4%" : "1%" }}
      >
        {points.map((point, index) => {
          const label = `${point.label}, ${point.completed} de ${point.total}`;
          return (
            <div
              className="group relative flex min-w-0 flex-1 flex-col items-center gap-2 text-muted last:font-semibold last:text-primary hover:text-primary"
              key={point.date}
              tabIndex={0}
              aria-label={label}
              role="img"
            >
              <div className="flex h-[108px] w-[90%] max-w-8 items-end rounded-lg bg-primary/8">
                <span
                  className="block w-full rounded-lg bg-primary/35 group-last:bg-primary group-hover:bg-primary group-focus:bg-primary"
                  style={{ height: point.completionRate + "%" }}
                />
              </div>
              <span className="text-sm capitalize">
                {period === 7
                  ? format(parseISO(point.date), "EEE", { locale: es })
                  : index % 6 === 2
                    ? point.label.split(" ")[0]
                    : ""}
              </span>
              <span
                className="absolute -top-8 z-20 hidden whitespace-nowrap rounded-lg bg-foreground px-2 py-1 text-xs font-medium text-white group-hover:block group-focus:block"
                style={
                  index < 5
                    ? { left: 0 }
                    : index >= points.length - 4
                      ? { right: 0 }
                      : undefined
                }
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
