# Customer entry and authentication testing

## Start

1. Start the NestJS backend on port 3000.
2. Set `EXPO_PUBLIC_API_URL` to the computer LAN address when testing on a phone.
3. Run `pnpm start --lan`, then open the project in Expo Go.
4. Before testing authentication on the phone, open `http://192.168.0.108:3000/api/v1/health/live` in the phone browser. If it does not return JSON, the phone cannot reach the backend and sign-in will report a timeout after 12 seconds.

## New-customer flow

1. Splash automatically opens Welcome.
2. Tap **Get Started**.
3. Choose English, Hindi or Marathi and continue.
4. Test both the native permission request and **Not now** paths on Location and Notifications.
5. Register with a name, Indian mobile number, optional email and a password of at least 10 characters.
6. In development, enter OTP `123456`.
7. Confirm successful session routing to the customer Home screen.

## Existing-customer flow

1. From Welcome, tap **Sign In**.
2. Test password sign-in with a registered email/phone and password.
3. Test OTP sign-in by entering the identity and selecting **Sign in with OTP**.
4. Confirm invalid fields show inline validation and backend errors remain visible.

## Password recovery

1. Select **Forgot password?** from Sign In.
2. Enter a registered identity, request the code and enter development OTP `123456`.
3. Enter and confirm a new password of at least 10 characters.
4. Confirm the flow returns to Sign In and the new password works.

Development OTP text and the role preview must not appear when `EXPO_PUBLIC_APP_ENV=production`.
