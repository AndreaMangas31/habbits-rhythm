"use client";
import { cn } from "@/lib/utils/cn";
import {
  closeActionClass,
  routineGridClass,
  routinePageClass,
  routinePanelClass,
} from "@/components/ui/routineStyles";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IconX } from "@tabler/icons-react";
import { fetchJSON } from "@/lib/http/fetch-json";
import { routes } from "@/shared/routes";
import type { CreateHabitInput, Habit, HabitColorToken } from "@/types/habit";
import type { HabitSuggestionMock } from "./mock";
import { everyDay, scheduleLabel } from "./routine";
import { HabitIdentityFields } from "./HabitIdentityFields";
import { HabitScheduleFields } from "./HabitScheduleFields";
import { HabitGoalFields } from "./HabitGoalFields";
import { HabitPreview } from "./HabitPreview";
import { HabitIdeasPanel } from "./HabitIdeasPanel";

const suggestedUnits: Record<string, string> = {
  read: "pages",
  sport: "min",
  meditation: "min",
  "drink-water": "glasses",
  "sleep-better": "hours",
  writing: "min",
  study: "min",
};

export function NewHabitView() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [icon, setIcon] = useState("IconPlant2");
  const [color, setColor] = useState<HabitColorToken>("habit-1");
  const [selectedWeekdays, setSelectedWeekdays] = useState(everyDay);
  const [times, setTimes] = useState<string[]>([]);
  const [amount, setAmount] = useState("1");
  const [unit, setUnit] = useState("times");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const hours = times.filter(Boolean).sort();
  const hasDuplicateTimes = new Set(hours).size !== hours.length;
  const target = Number(amount);
  const validTarget =
    Number.isInteger(target) && target >= 1 && target <= 99999;
  const draft: CreateHabitInput = {
    name: name.trim(),
    icon,
    color,
    description:
      scheduleLabel(selectedWeekdays) +
      (hours.length ? " · " + hours.join(", ") : ""),
    times: hours,
    frequency: selectedWeekdays.length === 7 ? "daily" : "weekly",
    weekdays: selectedWeekdays,
    goal: { target: validTarget ? target : 1, period: "day", unit },
  };
  function suggest(item: HabitSuggestionMock) {
    setName(item.name);
    setIcon(item.iconName);
    setColor(item.color);
    setUnit(suggestedUnits[item.id] ?? "times");
    setAmount("1");
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (
      saving ||
      !draft.name ||
      !selectedWeekdays.length ||
      hasDuplicateTimes ||
      !validTarget
    )
      return;
    setSaving(true);
    setError("");
    try {
      await fetchJSON<Habit>(routes.HABITS.CREATE, { json: draft });
      router.push("/dashboard");
    } catch {
      setSaving(false);
      setError("Couldn't save your habit. Please try again.");
    }
  }
  return (
    <main className={routinePageClass}>
      <header className="mb-5 md:mb-7 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="mb-1 text-[clamp(1.7rem,2.4vw,2.25rem)] font-bold leading-tight tracking-tight">
            New habit
          </h1>
          <p className="text-muted">Personalise your routine</p>
        </div>
        <Link
          href="/dashboard"
          aria-label="Cancel"
          className={closeActionClass}
        >
          <IconX size={21} />
        </Link>
      </header>
      <form className={routineGridClass} onSubmit={submit}>
        <div className="space-y-5 min-w-0">
          <HabitIdentityFields
            name={name}
            icon={icon}
            color={color}
            onNameChange={setName}
            onIconChange={setIcon}
            onColorChange={setColor}
          />
          <section className={cn(routinePanelClass, "space-y-6")}>
            <HabitScheduleFields
              ids={selectedWeekdays}
              times={times}
              duplicate={hasDuplicateTimes}
              onDaysChange={setSelectedWeekdays}
              onTimesChange={setTimes}
            />
            <HabitGoalFields
              amount={amount}
              unit={unit}
              onAmountChange={setAmount}
              onUnitChange={setUnit}
            />
          </section>
        </div>
        <aside className="grid min-w-0 gap-5 lg:sticky lg:top-6">
          <HabitPreview
            draft={draft}
            saving={saving}
            error={error}
            disabled={
              saving ||
              !draft.name ||
              !selectedWeekdays.length ||
              hasDuplicateTimes ||
              !validTarget
            }
          />
          <HabitIdeasPanel onSuggest={suggest} />
        </aside>
      </form>
    </main>
  );
}
