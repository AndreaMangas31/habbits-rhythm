import { IconClock } from "@tabler/icons-react";
import { HabitIcon } from "./HabitIcon";
import { goalLabel } from "@/features/habits/routine";
import type { CreateHabitInput } from "@/types/habit";

export function RoutineIdentity({ habit }: { habit: CreateHabitInput }) {
  const color = "var(--" + habit.color + ")";
  const times = habit.times?.join(" · ");
  const goal = goalLabel(habit.goal.target, habit.goal.unit);
  return (
    <>
      <span
        className="grid size-[42px] shrink-0 place-items-center rounded-[15px] md:size-[46px]"
        style={{
          color,
          backgroundColor: "color-mix(in srgb, " + color + " 13%, white)",
        }}
      >
        <HabitIcon name={habit.icon} className="size-6" stroke={1.85} />
      </span>
      <div className="min-w-0">
        <div className="font-semibold tracking-tight break-words">
          {habit.name || "Your habit"}
        </div>
        <div className="text-sm text-muted mt-0.5">
          {times && (
            <span className="inline-flex items-center gap-1 align-middle mr-2">
              <IconClock size={15} />
              {times}
            </span>
          )}
          {times && goal === "1 time" ? "" : goal}
        </div>
      </div>
    </>
  );
}
