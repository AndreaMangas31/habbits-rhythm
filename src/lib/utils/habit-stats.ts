import { scheduled } from "@/features/habits/routine";
import {
  eachDayOfInterval,
  endOfMonth,
  format,
  formatISO,
  parseISO,
  startOfDay,
  startOfMonth,
  startOfToday,
  subDays,
} from "date-fns";
import { es } from "date-fns/locale";
import type {
  DayActivityLevel,
  HeatmapDay,
  TrendPoint,
} from "@/types/dashboard";
import type { Habit, HabitCheckIn } from "@/types/habit";
import type { ActiveGoalProgress } from "@/types/user";
import { calculateStreaks } from "@/lib/utils/date";

export function toDayKey(date: Date) {
  return formatISO(startOfDay(date), { representation: "date" });
}

export function getCheckInsForHabit(checkIns: HabitCheckIn[], habitId: string) {
  return checkIns.filter((item) => item.habitId === habitId);
}

export function isCompletedOnDate(
  checkIns: HabitCheckIn[],
  habitId: string,
  date: Date | string,
) {
  const day = typeof date === "string" ? date : toDayKey(date);
  return checkIns.some(
    (item) =>
      item.habitId === habitId &&
      item.date === day &&
      item.status === "completed",
  );
}

function activityLevel(count: number, max: number): DayActivityLevel {
  if (count <= 0 || max <= 0) return 0;
  const ratio = count / max;
  if (ratio >= 0.85) return 4;
  if (ratio >= 0.65) return 3;
  if (ratio >= 0.4) return 2;
  return 1;
}

export function buildHeatmap(
  checkIns: HabitCheckIn[],
  habitIds: string[],
  days = 30,
): HeatmapDay[] {
  const today = startOfToday();
  const start = subDays(today, days - 1);
  const range = eachDayOfInterval({ start, end: today });
  const relevant = checkIns.filter((item) => habitIds.includes(item.habitId));

  const counts = range.map((date) => {
    const key = toDayKey(date);
    const count = relevant.filter(
      (item) => item.date === key && item.status === "completed",
    ).length;
    return { date: key, count };
  });

  const max = Math.max(...counts.map((item) => item.count), 1);

  return counts.map((item) => ({
    ...item,
    level: activityLevel(item.count, max),
  }));
}

export function buildTrend(
  checkIns: HabitCheckIn[],
  habitIds: string[],
  days = 30,
  habits?: Habit[],
): TrendPoint[] {
  const today = startOfToday();
  const start = subDays(today, days - 1);
  const range = eachDayOfInterval({ start, end: today });

  const relevant = checkIns.filter((item) => habitIds.includes(item.habitId));

  return range.map((date) => {
    const key = toDayKey(date);
    const scheduledIds =
      habits?.filter((h) => scheduled(h, date)).map((h) => h.id) ?? habitIds;
    const totalHabits = scheduledIds.length;
    const completed = new Set(
      relevant
        .filter(
          (item) =>
            scheduledIds.includes(item.habitId) &&
            item.date === key &&
            item.status === "completed",
        )
        .map((item) => item.habitId),
    ).size;

    return {
      date: key,
      label: format(date, "d MMM", { locale: es }),
      completed,
      total: totalHabits,
      completionRate: Math.round((completed / Math.max(1, totalHabits)) * 100),
    };
  });
}

export function buildWeeklyProgress(checkIns: HabitCheckIn[], habits: Habit[]) {
  const today = startOfToday();
  const days = today.getDay() || 7;
  const points = buildTrend(
    checkIns,
    habits.map((h) => h.id),
    days,
    habits,
  );
  const target = points.reduce((sum, p) => sum + p.total, 0);
  const completed = points.reduce((sum, p) => sum + p.completed, 0);

  return {
    weeklyCompleted: completed,
    weeklyTarget: target,
    weeklyProgress: Math.min(
      100,
      Math.round((completed / Math.max(target, 1)) * 100),
    ),
  };
}

export function buildActiveGoals(
  habits: Habit[],
  checkIns: HabitCheckIn[],
): ActiveGoalProgress[] {
  const today = startOfToday();
  const monthDays = eachDayOfInterval({
    start: startOfMonth(today),
    end: endOfMonth(today),
  });

  return habits.slice(0, 4).flatMap((habit) => {
    const planned = monthDays.filter((date) => scheduled(habit, date));
    if (!planned.length) return [];
    const completed = planned.filter(
      (date) => date <= today && isCompletedOnDate(checkIns, habit.id, date),
    ).length;

    return [
      {
        id: `goal-progress-${habit.id}`,
        habitId: habit.id,
        title: habit.name,
        completed,
        target: planned.length,
        unit: "días",
        periodLabel: "este mes",
      },
    ];
  });
}

export function getHabitMonthStats(checkIns: HabitCheckIn[], habit: Habit) {
  const today = startOfToday();
  const started = startOfDay(parseISO(habit.createdAt));
  const streaks = calculateStreaks(checkIns, habit, today);
  const monthStart = startOfMonth(today);
  const planned =
    started <= today
      ? eachDayOfInterval({ start: started, end: today }).filter((date) =>
          scheduled(habit, date),
        )
      : [];
  const completed = planned.filter((date) =>
    isCompletedOnDate(checkIns, habit.id, date),
  );
  const monthItems = planned.filter((date) => date >= monthStart);
  const completedMonth = completed.filter((date) => date >= monthStart).length;

  return {
    currentStreak: streaks.current,
    bestStreak: streaks.longest,
    completionRate: Math.round(
      (completed.length / Math.max(1, planned.length)) * 100,
    ),
    monthTotal: completedMonth,
    monthCompletionRate: Math.round(
      (completedMonth / Math.max(1, monthItems.length)) * 100,
    ),
  };
}

export function categoryFromHabit(habit: Habit) {
  const map: Record<string, string> = {
    read: "Lectura",
    sport: "Deporte",
    meditation: "Mindfulness",
    "drink-water": "Salud",
    "sleep-better": "Descanso",
    "healthy-eating": "Nutrición",
    writing: "Creatividad",
    study: "Aprendizaje",
    gratitude: "Bienestar",
  };

  return map[habit.id] ?? "Hábito";
}

export function parseDay(date: string) {
  return parseISO(date);
}
