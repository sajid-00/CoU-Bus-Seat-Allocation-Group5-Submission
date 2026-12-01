# CoU Bus Seat Allocation — Group 5
Node.js + Express + PostgreSQL collaborative starter.

## Setup
1. Install Node.js 18+ and PostgreSQL.
2. Copy `.env.example` to `.env` and update credentials.
3. `npm install`
4. `npm run migrate`
5. `npm run dev`

Health check: `GET http://localhost:3000/health`

Demo authentication uses headers: `x-user-id` and `x-role` (`RIDER` or `ADMIN`).
Replace demo auth with the course project's real authentication before production.

## Team contributions
See `docs/member-tasks/`. Each member owns a separate feature branch and must commit/push their module.
