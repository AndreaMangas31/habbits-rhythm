"use client";
import Image from "next/image";
import { Button } from "@/components/ui";
import { onboardingCopyMock as copy } from "@/features/onboarding/mock";

export function WelcomeStep({ onStart }: { onStart: () => void }) {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center text-center">
      <Image
        src="/plant.png"
        alt=""
        priority
        sizes="212px"
        width={527}
        height={681}
        className="w-[clamp(132px,22vh,212px)] mb-3"
      />
      <h1 className="text-[clamp(2rem,4.6vw,3.55rem)] tracking-[-.048em] font-bold leading-[1.07]">
        <span className="block">{copy.welcomeTitle[0]}</span>
        <span className="block text-primary">{copy.welcomeTitle[1]}</span>
      </h1>
      <p className="mt-5 max-w-[410px] px-3 text-base leading-relaxed text-[#606079] sm:text-lg">
        {copy.welcomeSubtitle}
      </p>
      <Button
        size="lg"
        className="mt-8 h-[52px] w-[216px] rounded-2xl text-base font-semibold shadow-[0_8px_24px_#6454ee35]"
        onClick={onStart}
      >
        Get started
      </Button>
      <div className="mt-8 flex gap-2" aria-hidden="true">
        <span className="w-6 h-2 rounded-full bg-primary" />
        <span className="size-2 rounded-full bg-primary/20" />
        <span className="size-2 rounded-full bg-primary/20" />
      </div>
    </section>
  );
}
