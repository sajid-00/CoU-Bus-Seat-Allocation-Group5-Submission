# Member 2 — Seat Allocation & Offers
Branch: `feature/member-2-allocation`
Own offer response and allocation logic.
Endpoints after integration:
- GET `/api/offers/me`
- POST `/api/offers/:offerId/accept`
- POST `/api/offers/:offerId/reject`
Admin/demo release endpoint is included for testing.
Offer window: 10 minutes. Ensure allocation uses a DB transaction and row locks.
