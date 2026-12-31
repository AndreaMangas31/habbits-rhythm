# Flowhabit

Tracker de hábitos pensado como proyecto de portfolio: onboarding, rachas, calendario e insights, con una arquitectura de front lista para enchufar un backend. El nombre del repo es `habbits-rhythm`; el de la app en la UI es **Flowhabit**.

Hoy no hay servidor: las llamadas pasan por un cliente `fetchJSON` que, por defecto, resuelve todo con un store mock en `localStorage`.

## Qué hace

- Onboarding (bienvenida, elección de hábitos y confirmación) o salto al dashboard si ya está completado.
- Dashboard: hábitos programados para hoy, progreso diario, actividad de 7/30 días, constancia y objetivos mensuales. Puedes marcar el check-in del día.
- Listado de hábitos, alta personalizada (nombre, icono/color, días, horarios opcionales y objetivo diario) y ficha de un hábito (detalle, rachas, notas).
- Páginas de calendario, objetivos, insights, estadísticas y ajustes.
- En Ajustes puedes **reiniciar el demo**: borra el onboarding y los registros locales para empezar desde cero.

La interfaz está en español. Los datos se guardan en el navegador con las claves `flowhabit:habits`, `flowhabit:checkins`, `flowhabit:notes` y `flowhabit:initialized`.

## Stack

- Next.js 16.2.10 (App Router), React 19.2.4, TypeScript
- Tailwind CSS 4, Mantine 9 (`@mantine/core`, `@mantine/dates`, `@mantine/hooks`)
- Recharts 3, Framer Motion, date-fns, Geist, Tabler Icons, clsx

Scripts en `package.json`: `dev`, `build`, `start`, `lint`.

## Cómo ejecutarlo en local

```bash
npm install
npm run dev
```

También valen `yarn dev`, `pnpm dev` o `bun dev`. Abre [http://localhost:3000](http://localhost:3000).

### Variable de entorno

| Variable               | Para qué                                                                                                                                                                                                                 |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_USE_MOCK` | El mock está activo salvo que valga exactamente `false`. En ese caso `fetchJSON` llama de verdad a las rutas `/api/...` definidas en `src/shared/routes.ts`. En el repo no hay implementación de esas rutas de servidor. |

No hace falta ningún `.env` para el modo demo.

## Estructura

```
habbits-rhythm/
├── src/app/
│   ├── page.tsx                 # redirige a /onboarding o /dashboard
│   ├── (onboarding)/onboarding/
│   └── (app)/                   # dashboard, habits, calendar, goals, insights, stats, settings
├── src/features/                # dashboard, habits, habit-detail, onboarding (+ hooks y mocks)
├── src/components/              # habit, calendar, charts, layout, onboarding, ui
├── src/lib/
│   ├── http/                    # fetchJSON y resolve-mock
│   ├── mock/store.ts            # mutaciones del demo
│   └── storage/                 # localStorage
├── src/shared/routes.ts         # catálogo de endpoints
└── package.json
```

## Estado

Frontend de portfolio con datos guardados localmente. Las rutinas nuevas comienzan sin historial ficticio. No hay cuentas reales, avisos programados, analítica ni variantes A/B. El layout todavía tiene un TODO para una página `not-found` cuando los flujos principales estén cerrados. El README que había era la plantilla de `create-next-app`.

## Organización de las pantallas

- `features/dashboard/DashboardView.tsx` compone `DaySummary`, `TodayHabits`, `UpcomingHabits`, `ActivityPanel`, `ConsistencyPanel` y `GoalsPanel`.
- `components/habit/HabitCard.tsx` comparte la presentación entre el dashboard y el listado; su control de check-in es opcional.
- `features/habits/NewHabitView.tsx` posee el estado del formulario y coordina sus campos y vista previa.
- El diseño utiliza utilidades de Tailwind. El CSS de fondo del onboarding conserva sus animaciones decorativas originales.

Las horas son orientativas: se marca el objetivo diario una sola vez. Los días fuera de la programación no penalizan el progreso ni las rachas.

## Pruebas de dominio

```bash
npx --yes tsx@4.23.18 --test tests/routine.test.ts
```

Cubren días programados, rachas, validación, estadísticas y persistencia sin añadir dependencias de ejecución.
