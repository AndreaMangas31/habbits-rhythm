"use client";

import Link from "next/link";
import { IconPlant2, IconPlus } from "@tabler/icons-react";
import { HabitCard } from "@/components/habit";
import { Button, Card, Skeleton } from "@/components/ui";
import { useHabits } from "@/features/habits";

export default function HabitsPage() {
  const { items, loading, error, refresh, toggleToday } = useHabits();

  const habitCards = items.map((item) =>
    item.scheduledToday ? (
      <HabitCard
        key={item.habit.id}
        habit={item.habit}
        streak={item.streak}
        checkable
        completedToday={item.completedToday}
        onToggle={() => {
          void toggleToday(item.habit.id);
        }}
      />
    ) : (
      <HabitCard key={item.habit.id} habit={item.habit} streak={item.streak} />
    ),
  );

  return (
    <div className="space-y-5 px-4 py-5 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">Your habits</h2>
          <p className="text-sm text-muted">
            Manage and complete your daily routine.
          </p>
        </div>
        <Link
          href="/habits/new"
          className="inline-flex h-10 items-center rounded-xl bg-primary px-4 text-sm font-medium text-white hover:bg-primary/90"
        >
          <IconPlus className="mr-1.5 h-4 w-4" />
          New
        </Link>
      </div>

      {loading ? (
        <Skeleton className="h-64 rounded-3xl" lines={6} />
      ) : error && items.length === 0 ? (
        <Card
          padding="lg"
          className="space-y-4 border border-foreground/5 text-center"
        >
          <p role="alert" className="text-sm text-muted">
            {error}
          </p>
          <Button onClick={() => void refresh()}>Try again</Button>
        </Card>
      ) : items.length === 0 ? (
        <Card
          padding="lg"
          className="flex flex-col items-center gap-3 border border-foreground/5 py-10 text-center"
        >
          <span className="grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary">
            <IconPlant2 size={28} aria-hidden />
          </span>
          <h3 className="text-lg font-semibold">No habits yet</h3>
          <p className="max-w-sm text-sm text-muted">
            Create your first habit and build your routine at your own pace.
          </p>
          <Link
            href="/habits/new"
            className="mt-2 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary/90"
          >
            <IconPlus size={18} aria-hidden /> Create habit
          </Link>
        </Card>
      ) : (
        <Card
          padding="lg"
          className="space-y-3 border border-foreground/5 shadow-card"
        >
          {error && (
            <p role="alert" className="text-sm text-muted">
              {error}
            </p>
          )}
          {habitCards}
        </Card>
      )}
    </div>
  );
}
