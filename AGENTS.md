# SnipBook Frontend Agent Guide

Last updated: 2026-07-11

This file applies to the entire `frontend_snipbook` repository. Read it before planning or changing frontend code. Update it in the same change whenever the milestone, routes, contracts, architecture, runtime, commands, or verification status changes.

## Product and milestone context

SnipBook is a premium multi-store grooming marketplace and appointment platform for customers, barbers/salon staff, salon owners, and future platform administrators.

The mobile engineering foundation is complete and the operational backend identity slice is now integrated. Phase 0 architecture and identity decisions are established; booking, payment, and provider policies remain future prerequisites.

The confidential blueprint is planning input. Do not commit, copy, upload, expose, or reproduce it. Do not invent policies when a product decision remains open.

## Current implementation

Implemented:

- Expo SDK 56, React Native 0.85, React 19, and strict TypeScript.
- Expo Router routes under `src/app`.
- Root session-hydration bootstrap and guarded role redirects.
- Customer registration, password/OTP login, OTP verification, recovery/reset, secure session hydration, refresh rotation, logout, and owner-onboarding integration.
- Reference-aligned splash/welcome onboarding with language choice, native location/notification prompts, country-prefix registration, terms consent, password visibility, OTP countdown/resend and recovery/reset guidance.
- Customer Home, Explore, server-driven salon filters, salon details, service catalogue, and barber roster integrated with marketplace APIs.
- Reference-aligned Slice 2 discovery frontend: offer/category Home, compact salon results, list/map navigation, filter bottom sheet, store details and barber profile actions.
- Mobile auth acceptance fixes: correctly separated identity/password fields, compact 360×640 auth composition, bounded API timeouts, guaranteed loading cleanup and dark native route transitions.
- Barber profiles use the dedicated store-scoped marketplace endpoint rather than deriving a profile from the full store response.
- Discovery polish adds structured salon/detail skeletons, dark animated route transitions, a complete individual barber profile, and a safe-area filter sheet that fully covers the tab bar.
- Customer navigation uses tab history and dynamic bottom safe-area spacing; discovery includes a pannable/zoomable selectable map plus reference-aligned salon cards, tabbed store details and barber profiles.
- Slice 3 is in progress: store details opens a multi-screen booking flow backed by the availability API, and the selected interval is retained only in the bounded Zustand booking draft.
- Booking now uses separate mobile routes for service/professional selection, add-ons placeholder, live date/time availability, booking notes and review. Salon result cards use a fixed responsive body/footer layout at compact widths. Saved-store persistence remains deferred to the engagement slice.
- Booking review captures a future payment preference, submits an authenticated idempotent booking request, and routes successful pending requests to a confirmation screen.
- My Bookings is API-backed, displays pending, confirmed, rejected and cancelled booking requests with salon/service/barber snapshots, and opens a booking-detail route with a status timeline plus customer cancellation. Reschedule/calendar actions remain placeholders.
- Reference-aligned Obsidian Gold UI for image-led entry/authentication, six-cell OTP, customer category/offer home, icon tab bar, list/map discovery, salon details, and barber profiles.
- Canonical six-role parsing with customer, professional, owner, and unsupported-administration routing.
- Development-only role switcher.
- Safe-area, TanStack Query, theme, localization, and session providers.
- Zustand stores for session metadata, preferences, active role/branch, and booking drafts.
- Fetch API client, normalized errors, request IDs, and query-key factories.
- English, Hindi, and Marathi resources with English fallback.
- Typed Obsidian Gold tokens and reusable UI primitives.
- Customer Slice 0 alignment: exact Razor Gold/Obsidian palette, 8px grid/radii, responsive shared Header/Chip/Badge/Divider/BottomSheet/Skeleton components, centralized routes and typed marketplace query hooks.
- Environment-selected marketplace service adapters; REST remains the default and mock data is explicitly opt-in.
- SecureStore-backed native token/device storage; web tokens remain memory-only. AsyncStorage remains preferences-only.
- ESLint, Prettier, strict type-checking, Jest Expo, testing-library, and CI.

Verified at foundation handoff:

- Formatting passes.
- ESLint passes with zero warnings.
- Strict TypeScript passes.
- Jest passes 17/17 tests.
- Expo Doctor passes 21/21 checks.
- Web renders with no console errors.
- Customer and professional role navigation works.
- Entry, registration, login, Home, and Explore layouts were viewport-audited at 390×844 and compact 360×640 sizes; forms scroll and remain reachable without horizontal overflow.

Not implemented:

- Production SMS/email OTP delivery and owner-onboarding review/approval.
- Store-scoped branch assignments from the future stores module.
- Booking rescheduling, payments, loyalty, reviews, notifications, support, store-scoped salon approval screens, or production map provider integration. The current map screen is a styled discovery preview pending provider selection.

## Runtime and commands

- Node: `>=22.13`; the workstation currently has Node `22.23.1` installed through `fnm`.
- Package manager: pnpm `10.15.1`, pinned in `package.json`.

The workstation also has an old system Node 20. Always verify the runtime before running pnpm:

```powershell
$env:Path = "$env:APPDATA\fnm\node-versions\v22.23.1\installation;$env:Path"
node --version
pnpm --version
```

Install and start over LAN:

```powershell
pnpm install
pnpm start --lan
```

To force an Expo Go-compatible QR code when `expo-dev-client` is installed, run `pnpm start:go --lan`. The QR URL must begin with `exp://`, not `exp+snipbook://`.

Run quality checks:

```powershell
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm doctor
```

Use Expo Go on a physical Android device on the same LAN. Android Studio/ADB is not part of the current setup. A phone cannot reach a computer backend through `localhost`; configure `EXPO_PUBLIC_API_URL` with the computer’s LAN IP.

## Repository architecture

Routes:

- `src/app/index.tsx` — hydration bootstrap and role redirect.
- `src/app/(auth)/` — placeholder authentication/development-role entry.
- `src/app/(customer)/` — customer tab shell.
- Customer tabs are Home, Explore, Bookings, Saved, and Profile. Salon details are hidden from the tab bar.
- `src/app/(professional)/` — barber/professional shell.
- `src/app/(owner)/` — owner and admin shell.

Supporting areas:

- `src/api/` — transport client and TanStack Query keys.
- `src/components/` — shared UI and role-aware composition.
- `src/config/` — validated public environment.
- `src/localization/` — i18next configuration and resources.
- `src/navigation/` — role-to-route mapping.
- `src/providers/` — root provider composition.
- `src/stores/` — bounded client state.
- `src/theme/` — typed design tokens.
- `src/types/` — public mobile/API contracts.
- `tests/` — tests; never place tests inside `src/app`.

## State boundaries

- TanStack Query owns all server/API response state.
- Zustand owns session metadata, preferences, active role/branch, and unfinished booking drafts only.
- React Hook Form and Zod should own form state and validation.
- AsyncStorage is restricted to non-sensitive preferences.
- Future access/refresh tokens and other secrets must use SecureStore.
- Do not duplicate query data in Zustand.

## Public contracts

User roles are exactly:

```text
customer | barber | salon_staff | salon_owner | platform_admin | support_agent
```

Role routing:

- `customer` → customer group.
- `barber` and `salon_staff` → professional group.
- `salon_owner` → owner group.
- `platform_admin` and `support_agent` → unsupported-mobile-role state.

Success envelope:

```json
{
  "success": true,
  "data": {},
  "requestId": "request-id"
}
```

Error envelope:

```json
{
  "success": false,
  "error": {
    "code": "MACHINE_READABLE_CODE",
    "message": "Human-readable message",
    "requestId": "request-id",
    "status": 400,
    "details": {}
  }
}
```

The frontend sends `X-Request-ID`. The backend should preserve or generate it, return the header, and include the same ID in its envelope.

Public environment variables:

```text
EXPO_PUBLIC_API_URL=http://localhost:3000
EXPO_PUBLIC_APP_ENV=development | test | production
EXPO_PUBLIC_DATA_SOURCE=api | mock
```

Native onboarding permissions use `expo-location` and `expo-notifications`. Expo Go uses an explicit notification UI-preview fallback because Android remote-notification functionality requires a development build; installed development builds request the real permission. Permission denials retain later-settings fallback paths.

## Frontend working rules

- Keep route files focused on navigation and composition; place reusable logic outside `src/app`.
- Use typed navigation and preserve role guards.
- Use the API client and TanStack Query for backend data.
- Use shared design tokens instead of literal colors, spacing, typography, radii, or touch sizes.
- Preserve English fallback and test long Hindi/Marathi strings when adding screens.
- Every screen must address loading, empty, error, offline/retry, permission-denied, and accessibility states as applicable.
- Keep minimum touch targets, accessibility labels, focus order, safe-area behavior, and dynamic text support.
- Never trust client-calculated availability, price, discount, tax, payment, loyalty, or authorization decisions.
- Keep development-only role switching disabled in production.
- Add or update tests for behavioral changes.
- Do not add real secrets, provider credentials, or a working `.env` to Git.
- Do not create commits, remotes, deployments, or releases unless explicitly requested.
- Preserve unrelated user changes.

## Phase discipline

Do not silently start Phase 1 features. Phase 0 must first approve:

- Business policies and provider choices.
- Role/permission matrix.
- Canonical design tokens and component inventory.
- Screen-to-route map and API matrix.
- Booking state machine.
- ADRs, initial data model, and prioritized backlog.

Phase 1 will be the first complete vertical slice: customer authentication, owner login/onboarding request, role-aware secure sessions, language selection, permission flows, Swagger contracts, errors, telemetry, and tests.

## Keep this guide current

Review this file before every frontend handoff. Update it whenever:

- A phase begins or completes.
- A placeholder becomes a working feature.
- Routes, roles, permissions, session types, API envelopes, or environment variables change.
- Design tokens, state ownership, storage, providers, or navigation architecture changes.
- Setup, test, build, or run commands change.
- Verification status or known blockers change.

Keep current-state sections factual. Record only checks that were actually run successfully; place detailed designs in maintained project documentation rather than turning this guide into a changelog.
