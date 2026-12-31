import {
  eachDayOfInterval,
  startOfDay,
  endOfMonth,
  endOfWeek,
  format,
  parseISO,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import type { Habit, HabitCheckIn } from "@/types/habit";
import { scheduled } from "@/features/habits/routine";

export type StreakSummary = {
  current: number;
  longest: number;
};

export type TimeBucket = {
  key: string;
  label: string;
  completed: number;
  total: number;
  completionRate: number;
};

export function formatDayLabel(
  dateValue: string | Date,
  pattern = "EEE d MMM",
) {
  const date = typeof dateValue === "string" ? parseISO(dateValue) : dateValue;
  return format(date, pattern);
}

/** Consecutive scheduled days, not consecutive stored records. */
export function calculateStreaks(
  checkIns: HabitCheckIn[],
  habit: Habit,
  referenceDate = new Date(),
): StreakSummary {
  const today = startOfDay(referenceDate);
  const started = startOfDay(parseISO(habit.createdAt));
  if (started > today) return { current: 0, longest: 0 };

  const completed = new Set(
    checkIns
      .filter(
        (item) => item.habitId === habit.id && item.status === "completed",
      )
      .map((item) => item.date),
  );
  let current = 0;
  let longest = 0;
  for (const date of eachDayOfInterval({ start: started, end: today })) {
    if (!scheduled(habit, date)) continue;
    const key = format(date, "yyyy-MM-dd");
    if (completed.has(key)) {
      current += 1;
      longest = Math.max(longest, current);
    } else if (date.getTime() !== today.getTime()) {
      // A scheduled day in the past with no completion breaks the streak.
      current = 0;
    }
  }
  return { current, longest };
}

function percentage(completed: number, total: number) {
  if (total === 0) {
    return 0;
  }

  return Math.round((completed / total) * 100);
}

export function aggregateByWeek(checkIns: HabitCheckIn[]) {
  const buckets = new Map<string, TimeBucket>();

  checkIns.forEach((checkIn) => {
    const date = parseISO(checkIn.date);
    const bucketStart = startOfWeek(date, { weekStartsOn: 1 });
    const bucketEnd = endOfWeek(date, { weekStartsOn: 1 });
    const key = format(bucketStart, "yyyy-MM-dd");
    const existing = buckets.get(key);

    if (existing) {
      existing.total += 1;
      existing.completed += checkIn.status === "completed" ? 1 : 0;
      existing.completionRate = percentage(existing.completed, existing.total);
      return;
    }

    const completed = checkIn.status === "completed" ? 1 : 0;

    buckets.set(key, {
      key,
      label: `${format(bucketStart, "dd MMM")} - ${format(bucketEnd, "dd MMM")}`,
      completed,
      total: 1,
      completionRate: percentage(completed, 1),
    });
  });

  return [...buckets.values()].sort((a, b) => (a.key > b.key ? 1 : -1));
}

export function aggregateByMonth(checkIns: HabitCheckIn[]) {
  const buckets = new Map<string, TimeBucket>();

  checkIns.forEach((checkIn) => {
    const date = parseISO(checkIn.date);
    const monthStart = startOfMonth(date);
    const monthEnd = endOfMonth(date);
    const key = format(monthStart, "yyyy-MM");
    const existing = buckets.get(key);

    if (existing) {
      existing.total += 1;
      existing.completed += checkIn.status === "completed" ? 1 : 0;
      existing.completionRate = percentage(existing.completed, existing.total);
      return;
    }

    const completed = checkIn.status === "completed" ? 1 : 0;

    buckets.set(key, {
      key,
      label: `${format(monthStart, "MMM yyyy")} (${format(monthStart, "d")}-${format(monthEnd, "d")})`,
      completed,
      total: 1,
      completionRate: percentage(completed, 1),
    });
  });

  return [...buckets.values()].sort((a, b) => (a.key > b.key ? 1 : -1));
}
