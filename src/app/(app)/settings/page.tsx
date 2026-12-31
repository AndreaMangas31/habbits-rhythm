"use client";
import { primaryActionClass } from "@/components/ui/routineStyles";

import Link from "next/link";
import { userMock } from "@/features/onboarding/mock";
import { Button, Card } from "@/components/ui";
import { useModalStore } from "@/stores/modalStore";

export default function SettingsPage() {
  const { openModal } = useModalStore();

  return (
    <div className="mx-auto max-w-2xl space-y-5 px-4 py-5 sm:px-6 lg:px-8">
      <div>
        <h2 className="text-xl font-semibold">Settings</h2>
        <p className="text-sm text-muted">
          Your profile and routine in this browser.
        </p>
      </div>

      <Card padding="lg" className="border border-foreground/5 shadow-card">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-base font-semibold text-primary">
            {userMock.avatarInitials}
          </span>
          <div>
            <p className="font-semibold">
              {userMock.firstName} {userMock.lastName}
            </p>
            <p className="text-sm text-muted">
              No account · data stored in this browser
            </p>
          </div>
        </div>
      </Card>

      <Card
        padding="lg"
        className="space-y-3 border border-foreground/5 shadow-card"
      >
        <h3 className="font-semibold">Your routine</h3>
        <p className="text-sm text-muted">
          Choose your suggested habits again. Your custom habits and history
          will be kept.
        </p>
        <Link className={primaryActionClass} href="/onboarding">
          Repeat onboarding
        </Link>
      </Card>
      <Card
        padding="lg"
        className="space-y-3 border border-foreground/5 shadow-card"
      >
        <h3 className="font-semibold">Reset demo</h3>
        <p className="text-sm text-muted">
          Delete your local habits, check-ins and notes to start fresh.
        </p>
        <Button
          variant="warning"
          className="rounded-xl"
          onClick={() => openModal("resetDemo")}
        >
          Reset demo
        </Button>
      </Card>
    </div>
  );
}
