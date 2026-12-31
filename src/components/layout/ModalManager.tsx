"use client";

import { ResetDemoModal } from "@/features/settings/ResetDemoModal";
import { useModalStore } from "@/stores/modalStore";

export function ModalManager() {
  const { openedModals, closeModal } = useModalStore();
  const activeModal = openedModals.at(-1);

  // Only the top modal is visible, so focus traps never compete.
  return (
    <ResetDemoModal
      opened={activeModal === "resetDemo"}
      onClose={() => closeModal("resetDemo")}
    />
  );
}
