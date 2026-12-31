// The routine screens share the same spacing and surface treatment.
// These are Tailwind class strings, not wrappers or a second styling system.
export const routinePageClass =
  "mx-auto w-full max-w-[1320px] px-4 py-6 text-foreground md:px-7 xl:px-12 xl:py-8 [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-3 [&_:focus-visible]:outline-primary";

export const routineGridClass =
  "grid items-start gap-4 lg:grid-cols-[minmax(0,1.52fr)_minmax(280px,1fr)] xl:gap-6";

export const routinePanelClass =
  "min-w-0 rounded-[22px] border border-foreground/5 bg-surface px-4 py-5 shadow-sm md:p-5 xl:px-6 xl:py-6";

export const primaryActionClass =
  "inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-primary px-4 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-[46px] sm:px-5 sm:text-base";

export const addActionClass =
  "mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-primary/35 text-sm font-medium text-primary hover:bg-primary/10";

export const closeActionClass =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-foreground/10 bg-surface text-muted hover:bg-primary/10";

export const panelTitleClass =
  "text-lg font-semibold tracking-tight xl:text-xl";
