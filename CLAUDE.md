# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Expo version notice

This project uses Expo SDK 57, which changed significantly from prior versions. **Read the versioned docs at https://docs.expo.dev/versions/v57.0.0/ before writing Expo-related code** — do not rely on older/general Expo knowledge.

## Design system

The current visual style (dark "organic" palette, Caprasimo/Figtree fonts, pill-shaped inputs and buttons) was implemented from a Claude Design handoff project, not authored from scratch in-repo:

- Handoff project: `claude.ai/design/p/fc01b0e3-f4ac-47ab-aa6b-25df58005d49` ("App de control de gastos"). Read it via the `claude_design` MCP (`/design-login` to authorize).
- Target screen: `Tarjetas Transporte.dc.html` in that project — the canvas mock for the card + movements screen and the "Nuevo movimiento" bottom sheet.
- Design tokens (colors, spacing, radii, fonts): `_ds/organic-c27c9976-9e64-44ac-89d9-6a5b291c0103/styles.css` in that project. `src/constants/theme.ts` (`Colors`, `HeadingFont`, `BodyFont`) is the hand-ported subset actually used by the app.
- There is no local copy of the handoff files in this repo — re-fetch from the project above if you need to check a value against the original mock.

When extending the UI (new screens, the `add-card`/`change-card-style` sheets, etc.), match this handoff's style rather than the pre-existing look: dark `background`/`backgroundElement`/`divider` tokens, `HeadingFont` (Caprasimo) for titles and big numbers, `BodyFont` weights for everything else, and the fixed-height pill inputs/buttons pattern established in `src/components/ui/add-movement-button.tsx`.

## Commands

- `npm run start` (or `npx expo start`) — start the dev server
- `npm run android` — build and run on Android
- `npm run ios` — build and run on iOS
- `npm run web` — run in a browser
- `npm run lint` — lint via `expo lint`
- `npx drizzle-kit generate` — generate a new SQL migration into `drizzle/` after editing `src/db/schema.ts`
- There is no test suite configured in this repo.

Package management: both `yarn.lock` and `package-lock.json` are present; check which one is currently in use before adding dependencies.

## Architecture

This is an Expo Router (file-based routing) app for tracking cards/accounts and their expense/income movements, using a local SQLite database via Drizzle ORM.

### Data layer (SQLite + Drizzle)

- `src/db/schema.ts` defines two tables: `cards` (id, name, amount, dueDate, styleId, ...) and `movements` (id, amount, type: 'expense'|'income', cardId FK with cascade delete). A card has many movements.
- `src/db/client.ts` opens the on-device SQLite database (`app.db`) and exports the `db` Drizzle instance.
- `drizzle.config.ts` points at `src/db/schema.ts` and outputs migrations to `drizzle/`. After changing the schema, run `npx drizzle-kit generate`; migrations are applied automatically at app startup.
- `src/app/_layout.tsx` runs migrations on boot via `useMigrations(db, migrations)` (migrations bundled from `@/drizzle/migrations`) and blocks rendering (keeping the splash screen up) until they succeed or fail.
- Data access is exposed through hooks, not through the `db` client directly, in `src/hooks/use-cards.ts` and `src/hooks/use-movements.ts`. Reads use Drizzle's `useLiveQuery` so components re-render automatically on writes; writes are plain async functions (`createCard`, `adjustCardAmount`, `updateCardDueDate`, `updateCardStyle`, `createMovement`). `adjustCardAmount` mutates a card's `amount` in place via a SQL expression rather than the caller computing the new total.

### App-level state

- `src/context/card-context.tsx` — `CardContextProvider`/`useCardContext` holds which card is currently "active" (selected in the carousel on the home screen), shared across the app.
- `src/context/portal-context.tsx` — a lightweight portal implementation (`PortalProvider`/`usePortal`) for rendering content (e.g. modals) above the normal component tree via absolutely-positioned overlay views. Both providers wrap the app in `src/app/_layout.tsx`, outside `ThemeProvider`.

### Screens and UI

- `src/app/index.tsx` is the sole screen: a card carousel (`components/ui/card-carousel.tsx`) driving the active card via `CardContext`, plus a movements carousel (`components/ui/movement-carousel.tsx`) and an add-movement action for the active card.
- `src/components/ui/` holds feature UI (cards, card styling/carousels, movements, segmented buttons); `src/components/` holds cross-cutting primitives (`themed-text`, `themed-view`, `themed-text-input`, `bottom-modal`, `date-picker`).
- Card visual styles (background/gradient/pill/text colors) are enumerated by numeric `styleId` in `src/constants/card-styles.ts` and rendered via `components/ui/card-style-mock.tsx`; `components/ui/change-card-style.tsx` lets a user pick one.
- Theming: `src/constants/theme.ts` defines light/dark color palettes (`Colors`), fonts, and spacing scale; `src/hooks/use-theme.ts` resolves the current palette from `src/hooks/use-color-scheme(.web).ts`. Prefer `ThemedText`/`ThemedView` (which read `Colors`) over hardcoded colors in new UI.
- Text in the UI (labels, error messages) is in Spanish — match this when adding user-facing strings.

### Path aliases

`tsconfig.json` defines `@/*` → `src/*`, `@/assets/*` → `assets/*`, `@/drizzle/*` → `drizzle/*`. Use these instead of relative imports across directories.

### Formatting

Prettier is configured (`.prettierrc.json`): no semicolons, single quotes, no parens around single arrow-function args, 120 print width, 2-space indent.
