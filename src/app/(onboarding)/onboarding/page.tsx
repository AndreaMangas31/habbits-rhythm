"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { IconPlant2 } from "@tabler/icons-react";
import {
  ConfirmationStep,
  HabitSelectionStep,
  WelcomeStep,
} from "@/components/onboarding";
import { Background } from "@/components/ui/Backgound";
import { useOnboarding } from "@/features/onboarding";

export default function OnboardingPage() {
  const router = useRouter();
  const reduce = useReducedMotion();
  const [isFinishing, setFinishing] = useState(false);
  const [error, setError] = useState("");
  const {
    step,
    start,
    selectedHabitIds,
    selectedHabits,
    goToStep,
    toggleHabit,
    completeOnboarding,
  } = useOnboarding();

  async function finish() {
    if (isFinishing) return;
    setFinishing(true);
    setError("");
    try {
      await completeOnboarding();
      router.replace("/dashboard");
    } catch {
      setError(
        "No se pudo guardar tu rutina. Comprueba el almacenamiento del navegador y vuelve a intentarlo.",
      );
      setFinishing(false);
    }
  }

  return (
    <main className="flow-intro relative isolate flex min-h-dvh flex-col overflow-x-clip text-foreground [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-3 [&_:focus-visible]:outline-primary">
      <Background />
      <header className="relative flex items-center gap-2 px-5 pt-5 sm:px-9 sm:pt-7 text-xl font-bold tracking-[-.045em]">
        <span className="grid size-9 place-items-center rounded-xl bg-primary text-white">
          <IconPlant2 size={24} />
        </span>
        Flowhabit
      </header>
      <p className="sr-only" aria-live="polite">
        Paso {step} de 3
      </p>
      <div className="relative my-auto w-full px-3 py-6 sm:px-7 sm:pb-14">
        <AnimatePresence
          mode="wait"
          initial={false}
          onExitComplete={() =>
            window.scrollTo({ top: 0, behavior: "instant" })
          }
        >
          <motion.div
            key={step}
            initial={{ opacity: 0, y: reduce ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.16 }}
          >
            {step === 1 && <WelcomeStep onStart={start} />}
            {step === 2 && (
              <HabitSelectionStep
                selectedHabitIds={selectedHabitIds}
                onToggleHabit={toggleHabit}
                onContinue={() => goToStep(3)}
                onBack={() => goToStep(1)}
              />
            )}
            {step === 3 && (
              <ConfirmationStep
                habits={selectedHabits}
                onBack={() => goToStep(2)}
                onFinish={finish}
                isFinishing={isFinishing}
                error={error}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}
