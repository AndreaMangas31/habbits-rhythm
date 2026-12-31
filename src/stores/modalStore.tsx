"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type ModalId = "resetDemo";

type ModalStore = {
  openedModals: ModalId[];
  openModal: (id: ModalId) => void;
  closeModal: (id: ModalId) => void;
  closeAllModals: () => void;
};

const ModalContext = createContext<ModalStore | null>(null);

export function ModalStoreProvider({ children }: { children: ReactNode }) {
  const [openedModals, setOpenedModals] = useState<ModalId[]>([]);

  function openModal(id: ModalId) {
    // Opening the same modal again brings it to the top without duplicates.
    setOpenedModals((current) => [
      ...current.filter((modal) => modal !== id),
      id,
    ]);
  }

  function closeModal(id: ModalId) {
    setOpenedModals((current) => current.filter((modal) => modal !== id));
  }

  function closeAllModals() {
    setOpenedModals([]);
  }

  return (
    <ModalContext.Provider
      value={{ openedModals, openModal, closeModal, closeAllModals }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModalStore() {
  const store = useContext(ModalContext);

  if (!store) {
    throw new Error("useModalStore must be used within ModalStoreProvider.");
  }

  return store;
}
