/** Seed notes shown on habit detail before the user writes their own. */
export const habitNotesMock = [
  "I felt more energised after completing this habit today.",
  "It was easier than expected. I'll keep the same schedule.",
  "There were distractions, but I still completed it.",
  "Small steps, steady progress.",
] as const;

export const habitDetailCopyMock = {
  notesPlaceholder: "Write a reflection on this habit...",
  emptyNotes: "No notes yet.",
  checkInLabel: "Check-in",
  completedLabel: "Completed",
};
