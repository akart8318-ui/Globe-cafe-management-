# Globe Bakers & Cafe — Full-stack application

Next.js App Router, Node.js, PostgreSQL, Prisma and Socket.IO application scaffold.

## Included
- Customer menu, cart and order creation
- Kitchen order dashboard and live order events
- Owner and Super Admin stock controls
- Role-aware staff sign-in
- PostgreSQL schema and seed data (117 menu entries)
- UPI intent generation for `8318505249-2@ybl`
- Docker Compose baseline

## Local setup
1. Install Node.js 22+ and Docker.
2. Copy `.env.example` to `.env`; set a unique `AUTH_SECRET` and strong staff passwords.
3. Start PostgreSQL: `docker compose up -d db`
4. Run `npm install`, `npm run db:generate`, `npx prisma migrate dev --name init`, `npm run db:seed`, then `npm run dev`.
5. Open `http://localhost:3000`.

## Production cautions
This is a source scaffold, not a production-ready deployment. UPI intent is not payment verification. Before launch, add verified payment webhooks, CSRF/origin checks, rate limiting, authenticated socket rooms, account recovery/MFA, backups, monitoring and end-to-end tests. The included custom Socket.IO server is intended for local/self-hosted deployment and is not the Vercel serverless entrypoint.