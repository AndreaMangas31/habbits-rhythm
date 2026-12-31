"use client";
import { IconCheck } from "@tabler/icons-react";
import type { HabitSuggestionMock } from "@/features/habits/mock";
import { cn } from "@/lib/utils/cn";
import { HABIT_COLOR_STYLES } from "./color-map";

type SelectableHabitCardProps = {
  habit: HabitSuggestionMock;
  selected: boolean;
  onToggle: (id: string) => void;
};

export function SelectableHabitCard({
  habit,
  selected,
  onToggle,
}: SelectableHabitCardProps) {
  const Icon = habit.icon;
  const colors = HABIT_COLOR_STYLES[habit.color];
  return (
    <button
      aria-pressed={selected}
      onClick={() => onToggle(habit.id)}
      className={cn(
        "relative flex flex-col items-center justify-center gap-2 w-full min-w-0 min-h-26 rounded-2xl border px-1 py-3 sm:min-h-28 transition-colors hover:border-primary/60",
        selected
          ? "border-primary bg-[#f4f2ff] ring-1 ring-primary"
          : "border-[#e5e4ef] bg-white hover:bg-[#fafaff]",
      )}
    >
      <span
        className={cn(
          "grid place-items-center rounded-2xl size-10 sm:size-12",
          colors.tintBg,
          colors.icon,
        )}
      >
        <Icon className="size-6 sm:size-7" stroke={1.85} />
      </span>
      <span className="text-sm font-semibold leading-tight tracking-tight max-w-full [overflow-wrap:anywhere] sm:text-base">
        {habit.id === "healthy-eating" ? (
          <>
            <span className="sm:hidden">Comer sano</span>
            <span className="hidden sm:inline">{habit.name}</span>
          </>
        ) : (
          habit.name
        )}
      </span>
      {selected && (
        <span
          className="absolute right-1.5 top-1.5 sm:right-3 sm:top-3 grid place-items-center size-[18px] sm:size-5 rounded-full bg-primary text-white"
          aria-hidden="true"
        >
          <IconCheck size={14} stroke={3} />
        </span>
      )}
    </button>
  );
}
