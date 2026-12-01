# Member 1 — Waitlist
Branch: `feature/member-1-waitlist`
Own waitlist join/leave/position routes and service/controller.
Endpoints after integration:
- POST `/api/trips/:tripId/waitlist`
- GET `/api/trips/:tripId/waitlist/me`
- DELETE `/api/trips/:tripId/waitlist/me`
Use `x-user-id` demo header. Ensure a rider cannot join twice or join when already confirmed.
