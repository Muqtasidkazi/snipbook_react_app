# SnipBook customer frontend implementation plan

Last updated: 2026-07-11

## Context and constraints

SnipBook is a premium multi-salon grooming marketplace. This plan covers the customer Expo application only. The existing NestJS REST authentication and marketplace integrations remain the default data source. Mock adapters may support domains whose backend APIs do not exist yet, but must use the same public types and service interfaces.

The application uses Expo Router under `src/app`, strict TypeScript, TanStack Query for server state, Zustand for bounded session/preferences/location/booking-draft state, React Hook Form with Zod for forms, Montserrat, secure native credential storage, and shared design tokens. Barber, owner, and platform-admin product work is outside this customer plan.

## Target structure

- `src/app/` — route composition only, grouped by authentication, permissions and customer areas.
- `src/components/ui/` — reusable responsive primitives and shared system states.
- `src/components/customer/` — reusable customer-domain presentation.
- `src/constants/` — theme aliases, route constants and safe mock fixtures.
- `src/hooks/` — typed query and platform hooks.
- `src/services/` — environment-selected service interfaces/adapters.
- `src/stores/` — session, preferences/location and booking draft only.
- `src/schemas/` and `src/types/` — validation and public domain contracts.

Existing folders remain valid while migration is incremental; do not duplicate working logic merely to match directory names.

## Slice plan

1. **Slice 0 — Foundation alignment:** exact customer palette/spacing/radius tokens; consolidated Screen/AppText/Button/Input/Card; Header, Chip, Badge, Divider, BottomSheet, LoadingSkeleton; safe areas/keyboard/touch targets; API/mock service boundary; routes/query hooks; responsive tests.
2. **Slice 1 — Entry and authentication:** splash, onboarding, registration, login, OTP, password recovery/reset, language, location and notification permissions using existing NestJS identity APIs and React Hook Form + Zod.
3. **Slice 2 — Discovery:** Home, list/map Explore, filters, Store Details and Barber Profile rebuilt with aligned components and existing marketplace APIs.
4. **Slice 3 — Booking:** service/add-on/barber selection, availability, notes, review, confirmation and My Bookings.
5. **Slice 4 — Payments:** method selection, checkout, promo/loyalty, success and failure.
6. **Slice 5 — Engagement:** saved stores, reviews, loyalty, rewards and notifications.
7. **Slice 6 — Support:** FAQ, chat and ticket lifecycle.
8. **Slice 7 — Profile/shared states:** profile plus loading, empty, offline, permission, API, session, hold, slot and pending-payment states.

## Current status

- Expo/application foundation, secure role-aware sessions and real authentication integration exist.
- Customer discovery APIs and initial Home/Explore/store/barber routes exist.
- Slice 0 is complete: the approved token system, responsive primitives, REST/mock service boundary, route constants and typed marketplace hooks are in place.
- Slice 1 is complete: splash, welcome, language, location/notification preference, registration, password/OTP login, OTP verification and recovery/reset use the aligned system and existing NestJS APIs.
- Slice 2 frontend is complete: reference-aligned Home, Explore list/map, filter sheet, salon result cards, salon details and barber profiles use the live marketplace service boundary.
- Slice 3 booking is in progress: service/professional selection, add-ons UI placeholder, live date/time availability, notes, review/payment preference, authenticated creation, confirmation, booking detail, customer cancellation and My Bookings are implemented. Payment, engagement and support remain unimplemented.

## Completed slices

- **Slice 0 — Foundation alignment (2026-07-05):** aligned Razor Gold/Obsidian tokens, 8px grid/radii, 44px controls, keyboard/safe-area Screen, AppText/Button/Input/Card, Header/Chip/Badge/Divider/BottomSheet/LoadingSkeleton and shared states. Added environment-selected API/mock marketplace adapters, route constants, normalized query hooks and compact/standard viewport tests. Existing REST authentication and marketplace contracts were not changed.
- **Slice 1 — Entry and authentication (2026-07-05):** implemented reference-aligned photographic splash/welcome onboarding, language choice, native location/notification prompts, registration with country prefix and terms consent, password/OTP login, password visibility, OTP countdown/resend, masked destination, account recovery and password reset guidance. React Hook Form controls fields and Zod validates submitted values. Development OTP remains hidden in production. Permission choices are persisted as non-sensitive preferences. External social identity controls are visually complete and provide configuration-pending feedback until backend contracts exist.
- **Slice 2 — Discovery frontend (2026-07-05):** rebuilt the customer Home offer/category/nearby experience, compact salon cards, Explore list/map navigation, filter bottom sheet, salon detail catalogue/team presentation and barber profile. Existing marketplace endpoints and normalized query hooks remain active. Future booking and external-provider controls are tappable configuration-pending UI rather than dead controls.

## Next recommended slice

Slice 3 is now in progress. The customer booking flow is split into mobile-sized routes: service/professional selection, add-ons placeholder, seven-day date and server-generated time slots, booking notes, review/payment preference, authenticated booking creation and confirmation. My Bookings reads the backend list, opens booking details, and shows pending, confirmed, rejected and cancelled states.

Next in Slice 3: add rescheduling backend rules/APIs, then wire the existing booking-detail placeholder. Owner/professional approval screens can follow once store-scoped role assignments are modelled.

The final Slice 2 polish replaces loading spinners with salon/detail skeletons, prevents white route flashes with dark animated transitions, completes individual barber profiles, and makes the filter sheet cover the bottom safe area and tab bar.

Mobile acceptance polish also preserves the previous tab on back navigation, lifts tab controls above Android gesture insets, adds map pan/zoom/pin selection, and aligns salon cards, tabbed store details and barber profiles with the customer reference.

Slice 2 frontend and backend contracts are complete. The next delivery is **Slice 3 — Booking**, beginning with the availability and booking-state API design before adding customer booking screens.

## Slice 2 frontend verification

- Home and Explore render without horizontal overflow at 360×640 and 390×844.
- Customer development-role navigation reaches the rebuilt Home shell and aligned bottom tabs.
- Existing marketplace query hooks remain the only server-state source.
- Loading, empty and error behavior remains provided by `SalonList` and shared states.

## Slice 0 verification

- Formatting, ESLint, strict TypeScript and Jest pass (12 tests).
- Expo Doctor passes 21/21 checks.
- Web rendering at 360×640 and 390×844 has no horizontal overflow.
- Responsive component tests cover both viewport sizes; Screen remains scrollable and keyboard-aware.
- Real REST APIs remain the default (`EXPO_PUBLIC_DATA_SOURCE=api`); mocks are opt-in only.

## Slice 1 verification

- Formatting, ESLint, strict TypeScript and Jest pass (17 tests).
- Expo Doctor completes successfully with Expo SDK-compatible location and notification packages.
- Splash, welcome, login and registration render without horizontal overflow at 360×640 and 390×844.
- Registration/login retain the existing NestJS contracts; development OTP is gated outside production.
- Physical-device acceptance steps, including native permissions and password recovery, are maintained in `CUSTOMER_AUTH_TESTING.md`.

## Notes for future Codex sessions

- Read this file and `AGENTS.md` before changing customer code.
- Preserve the NestJS API as the default source; use mocks only through typed adapters.
- Keep TanStack Query responses out of Zustand.
- Update this document after every slice with actual checks run and the next slice.
- Do not claim a slice complete until compact/standard mobile viewport checks and the full frontend quality gate pass.
