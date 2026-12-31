"use client";
import { primaryActionClass } from "@/components/ui/routineStyles";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { userMock } from "@/features/onboarding/mock";
import { Button, Card } from "@/components/ui";
import { fetchJSON } from "@/lib/http/fetch-json";
import { routes } from "@/shared/routes";
import { ResetDemoModal } from "@/features/settings/ResetDemoModal";

export default function SettingsPage() {
  const router = useRouter();
  const [resetOpened, setResetOpened] = useState(false);

  async function handleResetDemo() {
    await fetchJSON(routes.DEMO.RESET);
    router.replace("/onboarding");
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5 px-4 py-5 sm:px-6 lg:px-8">
      <div>
        <h2 className="text-xl font-semibold">Ajustes</h2>
        <p className="text-sm text-muted">
          Tu perfil y tu rutina en este navegador.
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
              Sin cuenta · datos guardados en este navegador
            </p>
          </div>
        </div>
      </Card>

      <Card
        padding="lg"
        className="space-y-3 border border-foreground/5 shadow-card"
      >
        <h3 className="font-semibold">Tu rutina</h3>
        <p className="text-sm text-muted">
          Vuelve a elegir los hábitos sugeridos. Tus hábitos personalizados y tu
          historial se conservarán.
        </p>
        <Link className={primaryActionClass} href="/onboarding">
          Repetir bienvenida
        </Link>
      </Card>
      <Card
        padding="lg"
        className="space-y-3 border border-foreground/5 shadow-card"
      >
        <h3 className="font-semibold">Reiniciar demo</h3>
        <p className="text-sm text-muted">
          Borra tus hábitos, registros y notas locales para empezar desde cero.
        </p>
        <Button
          variant="warning"
          className="rounded-xl"
          onClick={() => setResetOpened(true)}
        >
          Reiniciar demo
        </Button>
      </Card>
      <ResetDemoModal
        opened={resetOpened}
        onClose={() => setResetOpened(false)}
        onConfirm={handleResetDemo}
      />
    </div>
  );
}
