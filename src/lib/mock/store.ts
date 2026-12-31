import { scheduled, validateHabitInput } from "@/features/habits/routine";
import { startOfDay } from "date-fns";
import { userMock } from "@/features/onboarding/mock";
import { buildPresetHabits } from "@/lib/mock-data/seed";
import {
  STORAGE_KEYS,
  getStorageItem,
  removeStorageItem,
  setStorageItem,
} from "@/lib/storage/local-storage";
import { calculateStreaks } from "@/lib/utils/date";
import {
  buildActiveGoals,
  buildHeatmap,
  buildTrend,
  buildWeeklyProgress,
  getCheckInsForHabit,
  getHabitMonthStats,
  isCompletedOnDate,
  toDayKey,
} from "@/lib/utils/habit-stats";
import type { DashboardSummary, TodayHabitItem } from "@/types/dashboard";
import type {
  CreateHabitInput,
  Habit,
  HabitCheckIn,
  HabitNote,
  HabitSeedState,
} from "@/types/habit";

export const ONBOARDING_STORAGE_KEYS = {
  selectedHabitIds: "flowhabit:onboarding:selected-habit-ids",
  completedAt: "flowhabit:onboarding:completed-at",
} as const;

function getState(): HabitSeedState {
  return {
    habits: getStorageItem<Habit[]>(STORAGE_KEYS.habits, []),
    checkIns: getStorageItem<HabitCheckIn[]>(STORAGE_KEYS.checkIns, []),
    notes: getStorageItem<HabitNote[]>(STORAGE_KEYS.notes, []),
  };
}

function setState(nextState: HabitSeedState) {
  if (
    !setStorageItem(STORAGE_KEYS.habits, nextState.habits) ||
    !setStorageItem(STORAGE_KEYS.checkIns, nextState.checkIns) ||
    !setStorageItem(STORAGE_KEYS.notes, nextState.notes)
  ) {
    throw new Error("No se pudieron guardar los cambios en este navegador.");
  }
}

function ensureBrowserRuntime() {
  if (typeof window === "undefined") {
    throw new Error("Mock store requires browser runtime with localStorage.");
  }
}

function ensureInitialized() {
  const initialized = getStorageItem<boolean>(STORAGE_KEYS.initialized, false);

  if (initialized) {
    return;
  }

  // Never invent past check-ins when a visitor starts a routine. Retain legacy local records.
  const state = getState();
  const selectedIds = getStorageItem<string[]>(
    ONBOARDING_STORAGE_KEYS.selectedHabitIds,
    [],
  );
  if (!state.habits.length && selectedIds.length) {
    state.habits = buildPresetHabits().filter((habit) =>
      selectedIds.includes(habit.id),
    );
  }
  setState(state);
  if (!setStorageItem(STORAGE_KEYS.initialized, true)) {
    throw new Error("No se pudo iniciar el almacenamiento local.");
  }
}

function makeId(prefix: string) {
  return `${prefix}-${crypto.randomUUID()}`;
}

function getActiveHabits(state: HabitSeedState) {
  return state.habits.filter((habit) => habit.status === "active");
}

export function readActiveHabits() {
  ensureBrowserRuntime();
  ensureInitialized();
  return getActiveHabits(getState());
}

export function readCheckIns(habitId?: string) {
  ensureBrowserRuntime();
  ensureInitialized();
  const checkIns = getState().checkIns;
  return habitId ? getCheckInsForHabit(checkIns, habitId) : checkIns;
}

export function createHabitInStore(data: CreateHabitInput) {
  validateHabitInput(data);
  ensureBrowserRuntime();
  ensureInitialized();

  const state = getState();
  const now = new Date().toISOString();
  const habitId = makeId("habit");

  const habit: Habit = {
    id: habitId,
    name: data.name.trim(),
    description: data.description,
    icon: data.icon,
    color: data.color,
    frequency: data.frequency,
    weekdays: data.weekdays,
    times: data.times,
    status: "active",
    goal: {
      id: makeId("goal"),
      habitId,
      target: data.goal.target,
      period: data.goal.period,
      unit: data.goal.unit,
      createdAt: now,
      updatedAt: now,
    },
    createdAt: now,
    updatedAt: now,
    archivedAt: null,
  };

  setState({
    ...state,
    habits: [habit, ...state.habits],
  });

  return habit;
}

export function toggleCheckInInStore(id: string, date: Date = new Date()) {
  ensureBrowserRuntime();
  ensureInitialized();

  const state = getState();
  const day = toDayKey(date);
  const existing = state.checkIns.find(
    (item) => item.habitId === id && item.date === day,
  );
  const now = new Date().toISOString();
  const habit = state.habits.find((item) => item.id === id);
  if (!habit || habit.status !== "active" || !scheduled(habit, date)) {
    throw new Error("Este hábito no está programado para hoy.");
  }
  const completedValue = habit.goal.target;

  if (existing?.status === "completed") {
    const updated: HabitCheckIn = {
      ...existing,
      value: 0,
      status: "missed",
      updatedAt: now,
    };
    setState({
      ...state,
      checkIns: state.checkIns.map((item) =>
        item.id === existing.id ? updated : item,
      ),
    });
    return updated;
  }

  if (existing) {
    const updated: HabitCheckIn = {
      ...existing,
      value: completedValue,
      status: "completed",
      updatedAt: now,
    };
    setState({
      ...state,
      checkIns: state.checkIns.map((item) =>
        item.id === existing.id ? updated : item,
      ),
    });
    return updated;
  }

  const nextCheckIn: HabitCheckIn = {
    id: makeId("checkin"),
    habitId: id,
    date: day,
    value: completedValue,
    status: "completed",
    createdAt: now,
    updatedAt: now,
  };

  setState({
    ...state,
    checkIns: [...state.checkIns, nextCheckIn],
  });

  return nextCheckIn;
}

export function addNoteInStore(
  habitId: string,
  content: string,
  date = new Date(),
) {
  ensureBrowserRuntime();
  ensureInitialized();

  const state = getState();
  const now = new Date().toISOString();
  const note: HabitNote = {
    id: makeId("note"),
    habitId,
    date: toDayKey(date),
    content: content.trim(),
    createdAt: now,
    updatedAt: now,
  };

  setState({
    ...state,
    notes: [note, ...state.notes],
  });

  return note;
}

export function readDashboardSummary(): DashboardSummary {
  ensureBrowserRuntime();
  ensureInitialized();

  const state = getState();
  const habits = getActiveHabits(state);
  const habitIds = habits.map((habit) => habit.id);
  const today = startOfDay(new Date());
  const weekly = buildWeeklyProgress(state.checkIns, habits);

  const todayHabits: TodayHabitItem[] = habits
    .filter((h) => scheduled(h, today))
    .map((habit) => {
      const habitCheckIns = getCheckInsForHabit(state.checkIns, habit.id);
      const streaks = calculateStreaks(habitCheckIns, habit, today);
      const checkIn = habitCheckIns.find(
        (item) => item.date === toDayKey(today),
      );

      return {
        habit,
        completedToday: isCompletedOnDate(state.checkIns, habit.id, today),
        streak: streaks.current,
        checkIn,
      };
    });

  return {
    user: userMock,
    weeklyProgress: weekly.weeklyProgress,
    weeklyCompleted: weekly.weeklyCompleted,
    weeklyTarget: weekly.weeklyTarget,
    todayHabits,
    upcomingHabits: habits.filter((h) => !scheduled(h, today)),
    heatmap: buildHeatmap(state.checkIns, habitIds, 30),
    trend: buildTrend(state.checkIns, habitIds, 30, habits),
    goals: buildActiveGoals(habits, state.checkIns),
  };
}

export function readHabitDetail(id: string) {
  ensureBrowserRuntime();
  ensureInitialized();

  const state = getState();
  const habit = state.habits.find((item) => item.id === id);

  if (!habit) {
    return null;
  }

  const checkIns = getCheckInsForHabit(state.checkIns, id);
  const notes = state.notes
    .filter((note) => note.habitId === id)
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  return {
    habit,
    checkIns,
    notes,
    stats: getHabitMonthStats(checkIns, habit),
    trend: buildTrend(checkIns, [id], 30, [habit]),
    completedToday: isCompletedOnDate(checkIns, id, new Date()),
    user: userMock,
  };
}

export function isOnboardingCompleted() {
  if (typeof window === "undefined") {
    return false;
  }

  return Boolean(
    getStorageItem<string | null>(ONBOARDING_STORAGE_KEYS.completedAt, null),
  );
}

// Keep custom habits and past records intact when revisiting onboarding.
export function finishOnboarding(ids: string[]) {
  ensureBrowserRuntime();
  const previous = getState();
  const now = new Date().toISOString();
  const presets = buildPresetHabits(now);
  const presetIds = new Set(presets.map((habit) => habit.id));
  const selected = new Set(ids.filter((id) => presetIds.has(id)));
  if (!selected.size) throw new Error("Selecciona al menos un hábito.");
  const existing = new Set(previous.habits.map((habit) => habit.id));
  const added = presets.filter(
    (habit) => selected.has(habit.id) && !existing.has(habit.id),
  );
  const habits = previous.habits.map((habit): Habit => {
    if (!presetIds.has(habit.id)) return habit;
    const active = selected.has(habit.id);
    return {
      ...habit,
      status: active ? "active" : "archived",
      archivedAt: active ? null : (habit.archivedAt ?? now),
    };
  });
  const saved =
    setStorageItem(STORAGE_KEYS.habits, [...habits, ...added]) &&
    setStorageItem(STORAGE_KEYS.checkIns, previous.checkIns) &&
    setStorageItem(STORAGE_KEYS.notes, previous.notes) &&
    setStorageItem(STORAGE_KEYS.initialized, true) &&
    setStorageItem(ONBOARDING_STORAGE_KEYS.selectedHabitIds, [...selected]) &&
    setStorageItem(ONBOARDING_STORAGE_KEYS.completedAt, now);
  if (!saved)
    throw new Error("No se pudo guardar la rutina en este navegador.");
  return { ok: true };
}

export function clearOnboardingAndReset() {
  ensureBrowserRuntime();
  const removed = [
    ...Object.values(ONBOARDING_STORAGE_KEYS),
    ...Object.values(STORAGE_KEYS),
  ].map(removeStorageItem);

  if (removed.some((result) => !result)) {
    throw new Error("No se pudieron borrar todos los registros locales.");
  }
}
