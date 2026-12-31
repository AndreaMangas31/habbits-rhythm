import {
  IconBook,
  IconBottle,
  IconBrain,
  IconHeart,
  IconMoon,
  IconRun,
  IconSalad,
  IconSchool,
  IconWriting,
  type IconProps,
} from "@tabler/icons-react";
import type { ComponentType } from "react";
import type { HabitColorToken } from "@/types/habit";

export type HabitSuggestionMock = {
  id: string;
  name: string;
  description: string;
  icon: ComponentType<IconProps>;
  iconName: string;
  color: HabitColorToken;
};

/** Suggested habits shown in onboarding / create flow. */
export const habitsMock: HabitSuggestionMock[] = [
  {
    id: "sport",
    name: "Exercise",
    description: "Move your body every day to support energy and focus.",
    icon: IconRun,
    iconName: "IconRun",
    color: "habit-8",
  },
  {
    id: "read",
    name: "Read",
    description: "Set aside time to read, learn and grow every day.",
    icon: IconBook,
    iconName: "IconBook",
    color: "habit-1",
  },
  {
    id: "meditation",
    name: "Meditation",
    description: "Take a few minutes to breathe and slow down.",
    icon: IconBrain,
    iconName: "IconBrain",
    color: "habit-5",
  },
  {
    id: "drink-water",
    name: "Drink water",
    description: "Stay hydrated throughout the day.",
    icon: IconBottle,
    iconName: "IconBottle",
    color: "habit-3",
  },
  {
    id: "sleep-better",
    name: "Sleep better",
    description: "Build a relaxing evening routine for better sleep.",
    icon: IconMoon,
    iconName: "IconMoon",
    color: "habit-2",
  },
  {
    id: "healthy-eating",
    name: "Eat well",
    description: "Prioritise simple, balanced and sustainable meals.",
    icon: IconSalad,
    iconName: "IconSalad",
    color: "habit-7",
  },
  {
    id: "writing",
    name: "Write",
    description: "Write down ideas and reflections to gain clarity.",
    icon: IconWriting,
    iconName: "IconWriting",
    color: "habit-4",
  },
  {
    id: "study",
    name: "Study",
    description: "Set aside a focused, distraction-free study session.",
    icon: IconSchool,
    iconName: "IconSchool",
    color: "habit-6",
  },
  {
    id: "gratitude",
    name: "Practise gratitude",
    description: "End your day by reflecting on something you're grateful for.",
    icon: IconHeart,
    iconName: "IconHeart",
    color: "habit-1",
  },
];
