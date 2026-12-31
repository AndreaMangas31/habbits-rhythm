"use client";

import { Modal } from "@mantine/core";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { fetchJSON } from "@/lib/http/fetch-json";
import { routes } from "@/shared/routes";

type ResetDemoModalProps = {
  opened: boolean;
  onClose: () => void;
};

export function ResetDemoModal({ opened, onClose }: ResetDemoModalProps) {
  const router = useRouter();
  const [resetting, setResetting] = useState(false);
  const [error, setError] = useState("");

  function close() {
    if (resetting) return;
    setError("");
    onClose();
  }

  async function confirm() {
    if (resetting) return;

    setResetting(true);
    setError("");
    try {
      await fetchJSON(routes.DEMO.RESET);
      onClose();
      router.replace("/onboarding");
    } catch {
      setError("No se pudieron borrar los datos. Vuelve a intentarlo.");
    } finally {
      setResetting(false);
    }
  }

  return (
    <Modal
      opened={opened}
      onClose={close}
      title="¿Reiniciar tu rutina?"
      centered
      size="sm"
      radius="lg"
      withCloseButton={!resetting}
      closeOnEscape={!resetting}
      closeOnClickOutside={!resetting}
      closeButtonProps={{ "aria-label": "Cerrar" }}
    >
      <p className="text-sm leading-relaxed text-muted">
        Se borrarán todos tus hábitos, registros y notas guardados en este
        navegador. Esta acción no se puede deshacer.
      </p>
      {error && (
        <p role="alert" className="mt-4 text-sm text-red-700">
          {error}
        </p>
      )}
      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <button
          type="button"
          className="rounded-xl border border-foreground/10 px-4 py-2.5 text-sm font-medium hover:bg-background disabled:opacity-50"
          data-autofocus
          disabled={resetting}
          onClick={close}
        >
          Cancelar
        </button>
        <button
          type="button"
          className="rounded-xl bg-red-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-800 disabled:opacity-50"
          disabled={resetting}
          onClick={() => void confirm()}
        >
          {resetting ? "Borrando…" : "Borrar datos"}
        </button>
      </div>
    </Modal>
  );
}
