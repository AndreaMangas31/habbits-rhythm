import assert from "node:assert/strict";
import { test } from "node:test";
import { addDays, format, getISODay, startOfToday } from "date-fns";
import {
  goalLabel,
  scheduled,
  validateHabitInput,
} from "@/features/habits/routine";
import { calculateStreaks } from "@/lib/utils/date";
import { buildTrend } from "@/lib/utils/habit-stats";
import {
  clearOnboardingAndReset,
  createHabitInStore,
  finishOnboarding,
  readActiveHabits,
  readCheckIns,
  readDashboardSummary,
  toggleCheckInInStore,
} from "@/lib/mock/store";
import type { CreateHabitInput, Habit, HabitCheckIn } from "@/types/habit";

const start = new Date(2026, 11, 21, 12); // Monday, in the local timezone.
const input: CreateHabitInput = {
  name: "Read",
  description: "",
  icon: "IconPlant2",
  color: "habit-1",
  frequency: "weekly",
  weekdays: [1, 3, 5],
  times: ["08:30"],
  goal: { target: 1, period: "day", unit: "times" },
};
const habit: Habit = {
  ...input,
  id: "reading",
  createdAt: start.toISOString(),
  updatedAt: start.toISOString(),
  archivedAt: null,
  status: "active",
  goal: {
    ...input.goal,
    id: "reading-goal",
    habitId: "reading",
    createdAt: start.toISOString(),
    updatedAt: start.toISOString(),
  },
};

function completion(
  day: Date,
  status: HabitCheckIn["status"] = "completed",
): HabitCheckIn {
  const date = format(day, "yyyy-MM-dd");
  return {
    id: date,
    habitId: habit.id,
    date,
    status,
    value: status === "completed" ? 1 : 0,
    createdAt: day.toISOString(),
    updatedAt: day.toISOString(),
  };
}

test("scheduled days exclude unscheduled dates and dates before creation", () => {
  assert.equal(scheduled(habit, start), true);
  assert.equal(scheduled(habit, addDays(start, 1)), false);
  assert.equal(scheduled(habit, addDays(start, 2)), true);
  assert.equal(scheduled(habit, addDays(start, -7)), false);
});

test("old daily habits without weekdays remain scheduled every day", () => {
  assert.equal(
    scheduled(
      { ...habit, frequency: "daily", weekdays: undefined },
      addDays(start, 1),
    ),
    true,
  );
});

test("unscheduled days do not break a streak", () => {
  const records = [completion(start), completion(addDays(start, 2))];
  assert.deepEqual(calculateStreaks(records, habit, addDays(start, 3)), {
    current: 2,
    longest: 2,
  });
});

test("a missed scheduled day breaks a streak, but today can still be completed", () => {
  const records = [completion(start)];
  assert.deepEqual(calculateStreaks(records, habit, addDays(start, 2)), {
    current: 1,
    longest: 1,
  });
  assert.deepEqual(calculateStreaks(records, habit, addDays(start, 3)), {
    current: 0,
    longest: 1,
  });
});

test("duplicate check-ins do not inflate streak counts", () => {
  assert.deepEqual(
    calculateStreaks([completion(start), completion(start)], habit, start),
    { current: 1, longest: 1 },
  );
});

test("optional hours are allowed; invalid data is rejected", () => {
  assert.doesNotThrow(() => validateHabitInput({ ...input, times: [] }));
  for (const invalid of [
    { ...input, name: "  " },
    { ...input, weekdays: [] },
    { ...input, weekdays: [8] },
    { ...input, times: ["25:00"] },
    { ...input, times: ["08:00", "08:00"] },
    { ...input, goal: { ...input.goal, target: 0 } },
  ])
    assert.throws(() => validateHabitInput(invalid));
});

test("trend counts only scheduled days after creation", () => {
  const today = startOfToday();
  const recentHabit = {
    ...habit,
    createdAt: today.toISOString(),
    weekdays: [getISODay(today)],
  };
  const points = buildTrend(
    [completion(today), completion(today)],
    [habit.id],
    3,
    [recentHabit],
  );
  assert.deepEqual(
    points.map((point) => point.total),
    [0, 0, 1],
  );
  assert.deepEqual(
    points.map((point) => point.completed),
    [0, 0, 1],
  );
});

test("onboarding and check-ins persist without inventing history", () => {
  const entries = new Map<string, string>();
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: {
      localStorage: {
        getItem: (key: string) => entries.get(key) ?? null,
        setItem: (key: string, value: string) => entries.set(key, value),
        removeItem: (key: string) => entries.delete(key),
      },
    },
  });
  try {
    finishOnboarding(["read"]);
    assert.equal(readActiveHabits().length, 1);
    assert.deepEqual(readCheckIns(), []);
    const newHabit = createHabitInStore({
      ...input,
      name: "  Water  ",
      weekdays: [getISODay(new Date())],
    });
    assert.equal(newHabit.name, "Water");
    assert.deepEqual(newHabit.times, ["08:30"]);
    assert.equal(readDashboardSummary().todayHabits.length, 2);
    assert.equal(toggleCheckInInStore(newHabit.id).status, "completed");
    assert.equal(
      readDashboardSummary().todayHabits.find(
        (item) => item.habit.id === newHabit.id,
      )?.completedToday,
      true,
    );
    finishOnboarding(["sport"]);
    assert.deepEqual(
      readActiveHabits()
        .map((item) => item.name)
        .includes("Water"),
      true,
    );
    assert.equal(readCheckIns(newHabit.id).length, 1);
    assert.equal(toggleCheckInInStore(newHabit.id).status, "missed");
    assert.throws(() =>
      toggleCheckInInStore(newHabit.id, addDays(new Date(), 1)),
    );
    clearOnboardingAndReset();
    assert.equal(readActiveHabits().length, 0);
    assert.equal(readCheckIns().length, 0);
  } finally {
    Reflect.deleteProperty(globalThis, "window");
  }
});

test("goal labels remain English when legacy Spanish units are loaded", () => {
  assert.equal(goalLabel(1, "veces"), "1 time");
  assert.equal(goalLabel(2, "páginas"), "2 pages");
  assert.equal(goalLabel(1, "hours"), "1 hour");
});
