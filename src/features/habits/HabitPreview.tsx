import { panelTitleClass } from "@/components/ui/routineStyles";
import {
  primaryActionClass,
  routinePanelClass,
} from "@/components/ui/routineStyles";
import Link from "next/link";
import { IconCalendarWeek } from "@tabler/icons-react";
import { RoutineIdentity } from "@/components/habit/RoutineIdentity";
import type { CreateHabitInput } from "@/types/habit";
import { scheduleLabel, everyDay } from "./routine";

type HabitPreviewProps = {
  draft: CreateHabitInput;
  saving: boolean;
  disabled: boolean;
  error: string;
};

export function HabitPreview({
  draft,
  saving,
  disabled,
  error,
}: HabitPreviewProps) {
  return (
    <section className={routinePanelClass}>
      <h2 className={panelTitleClass}>Vista previa</h2>
      <div className="mt-4 rounded-2xl bg-[#eae6ff] bg-[url('/valley.svg')] bg-cover bg-right bg-no-repeat px-3 pb-3 pt-[106px]">
        <div className="flex min-w-0 items-center gap-3 rounded-xl bg-white p-3 shadow-md">
          <RoutineIdentity habit={draft} />
        </div>
      </div>
      <p className="flex items-center gap-2 text-sm mt-4 text-muted">
        <IconCalendarWeek size={19} />
        {scheduleLabel(draft.weekdays ?? everyDay) || "Sin días seleccionados"}
      </p>
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-6 border-t border-foreground/10 bg-surface px-5 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] md:static md:mt-5 md:px-0 md:pb-0 md:pt-4">
        <Link
          href="/dashboard"
          className="text-sm font-medium text-muted hover:text-primary"
        >
          Cancelar
        </Link>
        <button
          type="submit"
          className={primaryActionClass + " max-md:min-w-[55%]"}
          disabled={disabled}
        >
          {saving ? "Guardando…" : "Crear hábito"}
        </button>
      </div>
      {error && (
        <p role="alert" className="text-red-700">
          {error}
        </p>
      )}
    </section>
  );
}
