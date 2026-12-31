import type { AppUser } from "@/types/user";

export const userMock: AppUser = {
  id: "user-local-demo",
  firstName: "Local",
  lastName: "demo",
  email: "",
  avatarInitials: "FL",
};

export const onboardingCopyMock = {
  welcomeTitle: ["Small habits,", "big changes."],
  welcomeSubtitle:
    "Build a routine that works for you and see your progress every day.",
  selectionTitle: "What habits do you want to build?",
  selectionSubtitle: "Choose the habits that matter most to you.",
  confirmationTitle: "Great! Here are your habits",
  confirmationSubtitle: "You can always edit them later.",
};
