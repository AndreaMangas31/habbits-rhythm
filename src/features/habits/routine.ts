import type { HabitColorToken, Habit, CreateHabitInput } from "@/types/habit";
import { getISODay, startOfDay, parseISO } from "date-fns";

export const colors = [
  ["habit-1", "Violeta"],
  ["habit-2", "Lavanda"],
  ["habit-3", "Azul"],
  ["habit-4", "Celeste"],
  ["habit-5", "Esmeralda"],
  ["habit-6", "Verde"],
  ["habit-7", "Naranja"],
  ["habit-8", "Coral"],
] as const satisfies readonly (readonly [HabitColorToken, string])[];

export const days = [
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
  "Domingo",
];
export const everyDay = days.map((_, i) => i + 1);

export function scheduled(habit: Habit, date: Date) {
  return (
    startOfDay(parseISO(habit.createdAt)) <= startOfDay(date) &&
    (habit.weekdays?.includes(getISODay(date)) ?? true)
  );
}
export function scheduleLabel(ids: number[]) {
  if (ids.length === 7) return "Todos los días";
  return ids.map((id) => days[id - 1].slice(0, 3)).join(" · ");
}
export function goalLabel(target: number, unit: string) {
  const singular: Record<string, string> = {
    veces: "vez",
    vasos: "vaso",
    páginas: "página",
    horas: "hora",
    sesiones: "sesión",
    pasos: "paso",
  };
  return target + " " + (target === 1 ? (singular[unit] ?? unit) : unit);
}

/** Validate the domain input as well as native form constraints. */
export function validateHabitInput(input: CreateHabitInput): void {
  if (!input.name.trim() || input.name.trim().length > 70) {
    throw new Error("El nombre debe tener entre 1 y 70 caracteres.");
  }
  if (
    input.weekdays &&
    (input.weekdays.length === 0 ||
      new Set(input.weekdays).size !== input.weekdays.length ||
      input.weekdays.some(
        (day) => !Number.isInteger(day) || day < 1 || day > 7,
      ))
  ) {
    throw new Error("Selecciona días de la semana válidos.");
  }
  if (
    input.times &&
    (new Set(input.times).size !== input.times.length ||
      input.times.some((time) => !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)))
  ) {
    throw new Error("Selecciona horarios válidos y no repetidos.");
  }
  if (
    !Number.isInteger(input.goal.target) ||
    input.goal.target < 1 ||
    input.goal.target > 99999
  ) {
    throw new Error("El objetivo debe ser un entero positivo.");
  }
}
