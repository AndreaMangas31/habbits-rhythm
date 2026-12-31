"use client";
import { cn } from "@/lib/utils/cn";
import { fieldClass, labelClass } from "./formStyles";
import { IconChevronDown } from "@tabler/icons-react";

const units = [
  "veces",
  "min",
  "horas",
  "páginas",
  "vasos",
  "pasos",
  "km",
  "sesiones",
];
type HabitGoalFieldsProps = {
  amount: string;
  unit: string;
  onAmountChange: (amount: string) => void;
  onUnitChange: (unit: string) => void;
};

export function HabitGoalFields({
  amount,
  unit,
  onAmountChange,
  onUnitChange,
}: HabitGoalFieldsProps) {
  return (
    <div>
      <label className={labelClass} htmlFor="amount">
        Objetivo diario
      </label>
      <div className="flex gap-3">
        <input
          id="amount"
          className={cn(fieldClass, "max-w-[40%]")}
          required
          type="number"
          min="1"
          max="99999"
          value={amount}
          onChange={(e) => onAmountChange(e.target.value)}
        />
        <div className="relative flex-1">
          <select
            className={cn(fieldClass, "appearance-none")}
            aria-label="Unidad del objetivo"
            value={unit}
            onChange={(e) => onUnitChange(e.target.value)}
          >
            {units.map((u) => (
              <option key={u} value={u}>
                {u === "veces" && amount === "1" ? "vez" : u}
              </option>
            ))}
          </select>
          <IconChevronDown
            className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-muted"
            size={18}
          />
        </div>
      </div>
    </div>
  );
}
