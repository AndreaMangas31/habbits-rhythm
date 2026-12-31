export function DaySummary({ done, total }: { done: number; total: number }) {
  const percent = total ? Math.round((done / total) * 100) : 0;
  const left = total - done;
  return (
    <section
      className="relative mb-5 flex min-h-44 items-center gap-5 overflow-hidden rounded-3xl bg-[#eae6ff] bg-[url('/valley.svg')] bg-[length:auto_100%] bg-right bg-no-repeat px-[3.4%] py-7 before:absolute before:inset-0 before:bg-linear-to-r before:from-[#eae6ff] before:via-[#eae6ffba] before:to-transparent sm:gap-8 md:mb-6 max-sm:items-start max-sm:gap-3 max-sm:bg-[length:auto_156px] max-sm:bg-right-bottom max-sm:px-4 max-sm:pb-24 max-sm:pt-5 max-sm:before:bg-linear-to-b"
      aria-live="polite"
    >
      <div className="relative z-10 grid size-28 shrink-0 place-items-center text-[1.55rem] tracking-tight text-[#4937b6] sm:size-[clamp(112px,9vw,138px)] sm:text-[clamp(1.55rem,2.1vw,2rem)] max-sm:size-20 max-sm:text-xl">
        <svg
          className="absolute inset-0 size-full -rotate-90 fill-none stroke-[11]"
          viewBox="0 0 120 120"
          aria-hidden="true"
        >
          <circle cx="60" cy="60" r="52" stroke="white" opacity=".8" />
          <circle
            cx="60"
            cy="60"
            r="52"
            stroke="var(--primary)"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="100"
            strokeDashoffset={100 - percent}
            opacity={percent ? 1 : 0}
          />
        </svg>
        <strong>{percent}%</strong>
      </div>
      <div className="relative z-10 min-w-0">
        <p className="font-semibold text-sm text-[#5845ce]">Progreso de hoy</p>
        <h2 className="my-1 text-2xl font-bold leading-tight tracking-tight sm:text-[clamp(1.65rem,2.3vw,2.25rem)]">
          {total
            ? done + " de " + total + (total === 1 ? " hábito" : " hábitos")
            : "Día de descanso"}
        </h2>
        <p className="text-[#514c73] text-sm sm:text-base">
          {!total
            ? "No tienes hábitos para hoy."
            : !left
              ? "¡Rutina completada!"
              : left === 1
                ? "¡Solo te queda uno!"
                : done
                  ? "Te quedan " + left + " para terminar."
                  : "Elige por cuál quieres empezar."}
        </p>
      </div>
    </section>
  );
}
