"use client";

import { useMemo, useState } from "react";
import { fetchJSON } from "@/lib/http/fetch-json";
import { ONBOARDING_STORAGE_KEYS } from "@/lib/mock/store";
import { habitsMock } from "@/features/habits/mock";
import { getStorageItem } from "@/lib/storage";
import { routes } from "@/shared/routes";

export { ONBOARDING_STORAGE_KEYS };

export type OnboardingStep = 1 | 2 | 3;

export function useOnboarding() {
  const [step, setStep] = useState<OnboardingStep>(1);
  const [selectedHabitIds, setSelectedHabitIds] = useState<string[]>([]);

  const selectedHabits = useMemo(
    () => habitsMock.filter((habit) => selectedHabitIds.includes(habit.id)),
    [selectedHabitIds],
  );

  function goToStep(nextStep: OnboardingStep) {
    setStep(nextStep);
  }

  function nextStep() {
    setStep((prev) => (prev < 3 ? ((prev + 1) as OnboardingStep) : prev));
  }

  function previousStep() {
    setStep((prev) => (prev > 1 ? ((prev - 1) as OnboardingStep) : prev));
  }

  function toggleHabit(habitId: string) {
    setSelectedHabitIds((prev) =>
      prev.includes(habitId)
        ? prev.filter((id) => id !== habitId)
        : [...prev, habitId],
    );
  }

  function start() {
    const saved = getStorageItem<string[]>(
      ONBOARDING_STORAGE_KEYS.selectedHabitIds,
      [],
    );
    setSelectedHabitIds(
      habitsMock
        .filter((item) => saved.includes(item.id))
        .map((item) => item.id),
    );
    goToStep(2);
  }

  async function completeOnboarding() {
    await fetchJSON(routes.ONBOARDING.COMPLETE, { json: selectedHabitIds });
  }

  return {
    start,
    step,
    selectedHabitIds,
    selectedHabits,
    isSelectionEmpty: selectedHabitIds.length === 0,
    goToStep,
    nextStep,
    previousStep,
    toggleHabit,
    completeOnboarding,
  };
}
