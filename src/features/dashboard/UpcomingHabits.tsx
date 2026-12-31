import { panelTitleClass } from "@/components/ui/routineStyles";
import { routinePanelClass } from "@/components/ui/routineStyles";
import { HabitCard } from "@/components/habit";
import type { Habit } from "@/types/habit";

export function UpcomingHabits({ habits }: { habits: Habit[] }) {
  if (!habits.length) return null;
  return (
    <section className={routinePanelClass}>
      <h2 className={panelTitleClass}>Other days</h2>
      <div className="divide-y divide-foreground/5">
        {habits.map((habit) => (
          <HabitCard key={habit.id} habit={habit} />
        ))}
      </div>
    </section>
  );
}
