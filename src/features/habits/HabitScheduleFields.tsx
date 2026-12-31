"use client";
import { choiceClass } from "./formStyles";
import { fieldClass, labelClass } from "./formStyles";
import {
  addActionClass,
  closeActionClass,
} from "@/components/ui/routineStyles";
import { IconPlus, IconX } from "@tabler/icons-react";
import { days, everyDay } from "./routine";

const frequencies = [
  ["Todos los días", everyDay],
  ["Lunes a viernes", [1, 2, 3, 4, 5]],
  ["Fin de semana", [6, 7]],
] as const;
type HabitScheduleFieldsProps = {
  ids: number[];
  times: string[];
  duplicate: boolean;
  onDaysChange: (ids: number[]) => void;
  onTimesChange: (times: string[]) => void;
};

export function HabitScheduleFields({
  ids,
  times,
  duplicate,
  onDaysChange,
  onTimesChange,
}: HabitScheduleFieldsProps) {
  function toggleDay(id: number) {
    onDaysChange(
      ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id].sort(),
    );
  }
  return (
    <>
      <fieldset>
        <legend className={labelClass}>Frecuencia</legend>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {frequencies.map(([label, days]) => (
            <button
              key={label}
              type="button"
              className={choiceClass + " min-h-10 px-3"}
              aria-pressed={ids.join() === days.join()}
              onClick={() => onDaysChange([...days])}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="mb-2.5 mt-4 grid grid-cols-7 gap-1 sm:gap-2">
          {days.map((label, i) => (
            <button
              type="button"
              key={label}
              aria-label={label}
              className={
                choiceClass +
                " px-1 text-xs aria-pressed:bg-primary aria-pressed:text-white sm:text-sm"
              }
              aria-pressed={ids.includes(i + 1)}
              onClick={() => toggleDay(i + 1)}
            >
              {label.slice(0, 3)}
            </button>
          ))}
        </div>
        <p
          className={ids.length ? "text-muted text-sm" : "text-red-700 text-sm"}
        >
          {ids.length
            ? "Toca los días para personalizar la frecuencia."
            : "Selecciona al menos un día."}
        </p>
      </fieldset>
      <fieldset>
        <legend className={labelClass}>
          Horario <small>Opcional</small>
        </legend>
        {times.map((hour, i) => (
          <div className="mb-2 flex gap-2" key={i}>
            <input
              type="time"
              aria-label={"Hora " + (i + 1)}
              className={fieldClass}
              value={hour}
              onChange={(e) =>
                onTimesChange(
                  times.map((v, j) => (j === i ? e.target.value : v)),
                )
              }
            />
            <button
              type="button"
              className={closeActionClass}
              aria-label={"Quitar hora " + (i + 1)}
              onClick={() => onTimesChange(times.filter((_, j) => i !== j))}
            >
              <IconX size={19} />
            </button>
          </div>
        ))}
        {duplicate && (
          <p role="alert" className="text-red-700 text-sm">
            Esta hora ya está añadida.
          </p>
        )}
        <button
          type="button"
          className={addActionClass}
          onClick={() => onTimesChange([...times, ""])}
        >
          <IconPlus size={18} />
          Añadir hora
        </button>
        {times.length > 0 && (
          <p className="text-muted mt-2 text-sm">
            Las horas son orientativas. Marca el hábito una vez al cumplir el
            objetivo del día.
          </p>
        )}
      </fieldset>
    </>
  );
}
