"use client";
import { choiceClass } from "./formStyles";
import { cn } from "@/lib/utils/cn";
import { fieldClass, labelClass } from "./formStyles";
import { routinePanelClass } from "@/components/ui/routineStyles";
import { IconCheck } from "@tabler/icons-react";
import { HABIT_ICON_MAP } from "@/lib/icons/habit-icons";
import type { HabitColorToken } from "@/types/habit";
import { colors } from "./routine";

const icons = [
  ["IconPlant2", "Brote"],
  ["IconBook", "Lectura"],
  ["IconRun", "Deporte"],
  ["IconBottle", "Agua"],
  ["IconBrain", "Meditación"],
  ["IconMoon", "Descanso"],
  ["IconHeart", "Bienestar"],
  ["IconWalk", "Paseo"],
  ["IconBarbell", "Gimnasio"],
  ["IconWriting", "Escritura"],
  ["IconSchool", "Estudio"],
  ["IconSalad", "Alimentación"],
  ["IconMusic", "Música"],
  ["IconBrush", "Arte"],
] as const;
type HabitIdentityFieldsProps = {
  name: string;
  icon: string;
  color: HabitColorToken;
  onNameChange: (name: string) => void;
  onIconChange: (icon: string) => void;
  onColorChange: (color: HabitColorToken) => void;
};

export function HabitIdentityFields({
  name,
  icon,
  color,
  onNameChange,
  onIconChange,
  onColorChange,
}: HabitIdentityFieldsProps) {
  return (
    <section className={cn(routinePanelClass, "space-y-5")}>
      <div>
        <label htmlFor="habit-name" className={labelClass}>
          Nombre del hábito
        </label>
        <input
          id="habit-name"
          className={fieldClass}
          placeholder="Ej. Leer antes de dormir"
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          required
          maxLength={70}
        />
      </div>
      <fieldset>
        <legend className={labelClass}>
          Icono <small>Opcional</small>
        </legend>
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {icons.map(([id, label]) => {
            const Icon = HABIT_ICON_MAP[id];
            return (
              <button
                key={id}
                type="button"
                className={choiceClass}
                aria-pressed={icon === id}
                title={label}
                aria-label={label}
                onClick={() => onIconChange(icon === id ? "IconPlant2" : id)}
              >
                <Icon size={23} stroke={1.8} />
              </button>
            );
          })}
        </div>
      </fieldset>
      <fieldset>
        <legend className={labelClass}>Color</legend>
        <div className="flex flex-wrap gap-2 sm:gap-3">
          {colors.map(([id, label]) => (
            <button
              type="button"
              key={id}
              aria-label={label}
              aria-pressed={color === id}
              onClick={() => onColorChange(id)}
              className="grid size-7 place-items-center rounded-full border-2 border-white text-white aria-pressed:outline-2 aria-pressed:outline-offset-1 sm:size-8"
              style={{
                backgroundColor: "var(--" + id + ")",
                outlineColor: "var(--" + id + ")",
              }}
            >
              {color === id && <IconCheck stroke={3} size={19} />}
            </button>
          ))}
        </div>
      </fieldset>
    </section>
  );
}
