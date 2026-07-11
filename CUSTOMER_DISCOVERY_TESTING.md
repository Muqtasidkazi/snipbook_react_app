# Customer discovery manual test

## Start the applications

Backend (Swagger and API on port 3000):

```powershell
cd E:\snipbook_app\backend_snipbook
$env:Path = "$env:APPDATA\fnm\node-versions\v22.23.1\installation;$env:Path"
pnpm start:dev
```

Expo Go on the same Wi-Fi (the current workstation LAN address is `192.168.0.108`):

```powershell
cd E:\snipbook_app\frontend_snipbook
$env:Path = "$env:APPDATA\fnm\node-versions\v22.23.1\installation;$env:Path"
$env:EXPO_PUBLIC_API_URL = "http://192.168.0.108:3000"
pnpm start --lan
```

For web, use `http://localhost:3000` as the API URL and ensure `CORS_ORIGINS` includes the Expo web origin.

## App flow

1. Fully stop and restart Expo after changing `.env.local`; environment values are bundled at startup.
2. To register, enter a unique 10-digit Indian mobile number, a password of at least 10 characters, then use development OTP `123456`.
3. To log in later, use that mobile number or email and the same password.
4. Alternatively, use **Development role preview** → **Continue as customer** to skip authentication while testing discovery.
5. Home should show three recommended Mumbai salons from the backend.
6. Verify the image-led offer, horizontal service categories, compact nearby cards and five aligned bottom tabs.
7. In Explore, test list/map switching and the filter sheet for city, area, rating and sorting.
8. Open a salon, test save/share, review services and team, then open a barber profile.
9. Booking controls should show configuration-pending feedback because booking belongs to Slice 3.
10. Tap **Search salons** or the **Explore** tab.
11. Search city `Mumbai`; expect three results. Set area `Bandra`; expect The Grooming Lab.
12. Select **4★ and above**, apply filters, and confirm all visible results meet the rating.
13. Open The Grooming Lab. Confirm address, rating, hours, amenities, three services and two team members.
14. Confirm the service booking buttons are disabled and clearly marked for the next slice.
15. Open Bookings, Saved and Profile to verify the new tab shell and sign-out path.
16. From Explore, open **Map** and verify the Mumbai salon markers, then return to List view.
17. From Salon Details, open a team member's **View profile** screen.

Layout acceptance: on a compact phone, entry and login must fit without scrolling; registration may scroll vertically, but no input or action may be clipped horizontally or hidden beneath the tab bar/keyboard.

## API flow

Open `http://localhost:3000/docs` and test:

- `GET /api/v1/marketplace/stores?city=Mumbai`
- `GET /api/v1/marketplace/stores?city=Mumbai&area=Bandra`
- `GET /api/v1/marketplace/stores?latitude=19.0596&longitude=72.8295&sort=distance`
- `GET /api/v1/marketplace/stores/the-grooming-lab-bandra`

Latitude without longitude must return HTTP 400 with `LOCATION_COORDINATES_INCOMPLETE`.
