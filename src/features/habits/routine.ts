import type { HabitColorToken, Habit, CreateHabitInput } from "@/types/habit";
import { getISODay, startOfDay, parseISO } from "date-fns";

export const colors = [
  ["habit-1", "Violet"],
  ["habit-2", "Lavender"],
  ["habit-3", "Blue"],
  ["habit-4", "Sky blue"],
  ["habit-5", "Emerald"],
  ["habit-6", "Green"],
  ["habit-7", "Orange"],
  ["habit-8", "Coral"],
] as const satisfies readonly (readonly [HabitColorToken, string])[];

export const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
export const everyDay = days.map((_, i) => i + 1);

export function scheduled(habit: Habit, date: Date) {
  return (
    startOfDay(parseISO(habit.createdAt)) <= startOfDay(date) &&
    (habit.weekdays?.includes(getISODay(date)) ?? true)
  );
}
export function scheduleLabel(ids: number[]) {
  if (ids.length === 7) return "Every day";
  return ids.map((id) => days[id - 1].slice(0, 3)).join(" · ");
}
export function goalLabel(target: number, unit: string) {
  // Legacy units are normalised for display without changing stored habit data.
  const legacyUnits: Record<string, string> = {
    veces: "times",
    vasos: "glasses",
    páginas: "pages",
    horas: "hours",
    sesiones: "sessions",
    sesión: "sessions",
    sesion: "sessions",
    pasos: "steps",
  };
  const displayUnit = legacyUnits[unit] ?? unit;
  const singular: Record<string, string> = {
    times: "time",
    glasses: "glass",
    pages: "page",
    hours: "hour",
    sessions: "session",
    steps: "step",
  };
  return (
    target +
    " " +
    (target === 1 ? (singular[displayUnit] ?? displayUnit) : displayUnit)
  );
}

/** Validate the domain input as well as native form constraints. */
export function validateHabitInput(input: CreateHabitInput): void {
  if (!input.name.trim() || input.name.trim().length > 70) {
    throw new Error("The name must contain 1 to 70 characters.");
  }
  if (
    input.weekdays &&
    (input.weekdays.length === 0 ||
      new Set(input.weekdays).size !== input.weekdays.length ||
      input.weekdays.some(
        (day) => !Number.isInteger(day) || day < 1 || day > 7,
      ))
  ) {
    throw new Error("Select valid weekdays.");
  }
  if (
    input.times &&
    (new Set(input.times).size !== input.times.length ||
      input.times.some((time) => !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)))
  ) {
    throw new Error("Select valid, unique times.");
  }
  if (
    !Number.isInteger(input.goal.target) ||
    input.goal.target < 1 ||
    input.goal.target > 99999
  ) {
    throw new Error("The goal must be a positive integer.");
  }
}
