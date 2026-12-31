"use client";
import { choiceClass } from "./formStyles";
import { panelTitleClass } from "@/components/ui/routineStyles";
import { routinePanelClass } from "@/components/ui/routineStyles";
import { habitsMock, type HabitSuggestionMock } from "./mock";

export function HabitIdeasPanel({
  onSuggest,
}: {
  onSuggest: (item: HabitSuggestionMock) => void;
}) {
  return (
    <section className={routinePanelClass}>
      <h2 className={panelTitleClass}>Ideas to get started</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {habitsMock.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              className={choiceClass + " min-h-10 px-3"}
              onClick={() => onSuggest(item)}
            >
              <Icon size={18} style={{ color: "var(--" + item.color + ")" }} />
              {item.name}
            </button>
          );
        })}
      </div>
    </section>
  );
}
