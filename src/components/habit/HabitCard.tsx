"use client";

import Link from "next/link";
import { IconCheck, IconFlameFilled } from "@tabler/icons-react";
import { RoutineIdentity } from "./RoutineIdentity";
import { scheduleLabel, everyDay } from "@/features/habits/routine";
import { cn } from "@/lib/utils/cn";
import type { Habit } from "@/types/habit";

type HabitCardProps = {
  habit: Habit;
  streak?: number;
  className?: string;
} & (
  | {
      checkable: true;
      completedToday: boolean;
      onToggle: () => void;
      disabled?: boolean;
      pending?: boolean;
    }
  | { checkable?: false }
);

/** A habit in a list; check-in controls are present only for scheduled habits. */
export function HabitCard(props: HabitCardProps) {
  const { habit, streak = 0, className } = props;

  return (
    <div
      className={cn(
        "flex min-h-[74px] items-center gap-2.5 py-3.5 md:min-h-20 xl:gap-4",
        className,
      )}
    >
      <Link
        href={`/habits/${habit.id}`}
        className="flex min-w-0 flex-1 items-center gap-2.5 break-words hover:text-primary md:gap-3.5"
      >
        <RoutineIdentity habit={habit} />
      </Link>
      {streak > 0 && (
        <span
          className="flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-medium text-muted sm:text-sm"
          title="Racha actual en días programados"
        >
          <IconFlameFilled size={17} color="#f5913b" />
          {streak}{" "}
          <span className="hidden sm:inline">
            {streak === 1 ? "día" : "días"}
          </span>
        </span>
      )}
      {props.checkable ? (
        <button
          type="button"
          className="group grid size-11 shrink-0 place-items-center rounded-full disabled:opacity-60"
          aria-pressed={props.completedToday}
          aria-label={
            (props.completedToday ? "Desmarcar " : "Completar ") + habit.name
          }
          disabled={props.disabled || props.pending}
          aria-busy={props.pending || undefined}
          onClick={props.onToggle}
        >
          <span
            className={cn(
              "grid size-7 place-items-center rounded-full border-2 border-foreground/15 text-white group-hover:border-primary",
              props.completedToday && "border-primary bg-primary",
              props.pending && "animate-pulse motion-reduce:animate-none",
            )}
          >
            {props.completedToday && <IconCheck size={19} stroke={3} />}
          </span>
        </button>
      ) : (
        <span className="max-w-[35%] shrink-0 text-right text-xs text-muted sm:text-sm">
          {scheduleLabel(habit.weekdays ?? everyDay)}
        </span>
      )}
    </div>
  );
}
