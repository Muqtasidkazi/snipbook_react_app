# SnipBook

Expo-managed React Native foundation for SnipBook. This milestone contains a role-aware application shell and development previews; it does not implement authentication or business APIs.

## Requirements

- Node.js 22.13 or newer (`.nvmrc` is included)
- Corepack enabled
- pnpm 10.15.1
- Expo Go on a physical Android device for LAN testing

## Start

```sh
corepack enable
pnpm install
pnpm start
```

Copy `.env.example` to `.env` when overriding the API address. On a physical device, use the computer's LAN IP instead of `localhost`.

## Quality checks

```sh
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm doctor
```

The sign-in screen includes a development-only role selector for customer, barber, owner, and admin route testing. It is excluded when `EXPO_PUBLIC_APP_ENV=production`.
