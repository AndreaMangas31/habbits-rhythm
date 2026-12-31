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
  ["Every day", everyDay],
  ["Weekdays", [1, 2, 3, 4, 5]],
  ["Weekends", [6, 7]],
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
        <legend className={labelClass}>Frequency</legend>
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
            ? "Select the days to customise your schedule."
            : "Select at least one day."}
        </p>
      </fieldset>
      <fieldset>
        <legend className={labelClass}>
          Schedule <small>Optional</small>
        </legend>
        {times.map((hour, i) => (
          <div className="mb-2 flex gap-2" key={i}>
            <input
              type="time"
              aria-label={"Time " + (i + 1)}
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
              aria-label={"Remove time " + (i + 1)}
              onClick={() => onTimesChange(times.filter((_, j) => i !== j))}
            >
              <IconX size={19} />
            </button>
          </div>
        ))}
        {duplicate && (
          <p role="alert" className="text-red-700 text-sm">
            This time has already been added.
          </p>
        )}
        <button
          type="button"
          className={addActionClass}
          onClick={() => onTimesChange([...times, ""])}
        >
          <IconPlus size={18} />
          Add time
        </button>
        {times.length > 0 && (
          <p className="text-muted mt-2 text-sm">
            Times are optional guides. Mark the habit when you meet your daily
            goal.
          </p>
        )}
      </fieldset>
    </>
  );
}
