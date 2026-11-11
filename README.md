# Flowhabit

Tracker de hábitos pensado como proyecto de portfolio: onboarding, rachas, calendario e insights, con una arquitectura de front lista para enchufar un backend. El nombre del repo es `habbits-rhythm`; el de la app en la UI es **Flowhabit**.

Hoy no hay servidor: las llamadas pasan por un cliente `fetchJSON` que, por defecto, resuelve todo con un store mock en `localStorage`.

## Qué hace

- Onboarding (bienvenida, elección de hábitos y confirmación) o salto al dashboard si ya está completado.
- Dashboard: hábitos de hoy, anillo de progreso semanal, heatmap de constancia, tendencia de 30 días y objetivos activos. Puedes marcar el check-in del día.
- Listado de hábitos, alta de uno nuevo y ficha de un hábito (detalle, rachas, notas).
- Páginas de calendario, objetivos, insights, estadísticas y ajustes.
- En Ajustes puedes **reiniciar el demo**: borra el onboarding y vuelve a generar el historial local.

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

| Variable | Para qué |
| --- | --- |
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

Frontend de portfolio con datos mock y persistencia local. El layout todavía tiene un TODO para una página `not-found` cuando los flujos principales estén cerrados. El README que había era la plantilla de `create-next-app`.
