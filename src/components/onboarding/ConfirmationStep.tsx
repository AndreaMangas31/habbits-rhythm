"use client";
import { IconCheck } from "@tabler/icons-react";
import type { HabitSuggestionMock } from "@/features/habits/mock";
import { OnboardingProgress } from "./OnboardingProgress";
import { HABIT_COLOR_STYLES } from "./color-map";
import { cn } from "@/lib/utils/cn";

type Props = {
  habits: HabitSuggestionMock[];
  onFinish: () => void;
  onBack: () => void;
  isFinishing: boolean;
  error: string;
};
export function ConfirmationStep({
  habits,
  onFinish,
  onBack,
  isFinishing,
  error,
}: Props) {
  return (
    <section className="mx-auto rounded-[28px] border border-white bg-white/95 p-[clamp(18px,3vw,36px)] shadow-sm max-w-[620px]">
      <OnboardingProgress step={3} totalSteps={3} percent={100} />
      <header className="my-6 text-center">
        <h1 className="text-2xl sm:text-[1.9rem] font-bold leading-tight tracking-[-.035em]">
          {habits.length === 1
            ? "¡Genial! Este es tu hábito"
            : "¡Genial! Estos son tus hábitos"}
        </h1>
        <p className="text-[#62627c] mt-2">
          Podrás añadir más desde el dashboard.
        </p>
      </header>
      <ul className="space-y-2.5">
        {habits.map((habit) => {
          const Icon = habit.icon;
          const color = HABIT_COLOR_STYLES[habit.color];
          return (
            <li
              key={habit.id}
              className={cn(
                "flex items-center gap-3 px-4 py-3.5 rounded-2xl font-semibold",
                color.tintBg,
              )}
            >
              <Icon
                className={cn("shrink-0 size-6", color.icon)}
                stroke={1.9}
              />
              {habit.name}
              <span
                className="ml-auto grid place-items-center size-5 shrink-0 rounded-full bg-success text-white"
                aria-hidden="true"
              >
                <IconCheck size={14} stroke={3} />
              </span>
            </li>
          );
        })}
      </ul>
      {error && (
        <p role="alert" className="text-red-700 mt-4">
          {error}
        </p>
      )}
      <button
        type="button"
        className="mt-6 h-12 w-full rounded-2xl bg-[#148156] text-base font-semibold text-white hover:bg-[#0d714b] disabled:opacity-50"
        onClick={onFinish}
        disabled={isFinishing}
      >
        {isFinishing ? "Guardando…" : "Ir a mi dashboard ✨"}
      </button>
      <button
        className="mx-auto mt-3 block px-3 py-2 text-sm font-medium text-muted hover:text-primary"
        onClick={onBack}
        disabled={isFinishing}
      >
        Cambiar selección
      </button>
    </section>
  );
}
