"use client";
import { OnboardingProgress } from "./OnboardingProgress";
import { SelectableHabitCard } from "./SelectableHabitCard";
import { Button } from "@/components/ui";
import { habitsMock } from "@/features/habits/mock";
import { onboardingCopyMock as copy } from "@/features/onboarding/mock";

type Props = {
  selectedHabitIds: string[];
  onToggleHabit: (habitId: string) => void;
  onContinue: () => void;
  onBack: () => void;
};

export function HabitSelectionStep({
  selectedHabitIds,
  onToggleHabit,
  onContinue,
  onBack,
}: Props) {
  const count = selectedHabitIds.length;
  return (
    <section className="mx-auto rounded-[28px] border border-white bg-white/95 p-[clamp(18px,3vw,36px)] shadow-sm max-w-[830px]">
      <OnboardingProgress step={2} totalSteps={3} percent={66} />
      <header className="my-5 sm:my-7 text-center">
        <h1 className="text-2xl sm:text-[2rem] font-bold leading-tight tracking-[-.035em]">
          {copy.selectionTitle}
        </h1>
        <p className="mt-2 text-[#62627c] text-sm sm:text-base">
          {copy.selectionSubtitle}
        </p>
      </header>
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {habitsMock.map((habit) => (
          <SelectableHabitCard
            key={habit.id}
            habit={habit}
            selected={selectedHabitIds.includes(habit.id)}
            onToggle={onToggleHabit}
          />
        ))}
      </div>
      <footer className="flex items-center justify-between gap-2 flex-wrap mt-6">
        <button
          className="py-2 text-sm sm:text-base font-medium text-muted hover:text-primary"
          onClick={onBack}
        >
          Volver
        </button>
        <span className="text-sm text-[#5845ce] font-medium" aria-live="polite">
          {count}{" "}
          <span className="hidden sm:inline">
            {count === 1 ? "seleccionado" : "seleccionados"}
          </span>
          <span className="sm:hidden">de {habitsMock.length}</span>
        </span>
        <Button
          size="lg"
          className="h-12 px-4 sm:px-8 font-semibold rounded-2xl"
          disabled={!count}
          onClick={onContinue}
        >
          Continuar
        </Button>
      </footer>
    </section>
  );
}
