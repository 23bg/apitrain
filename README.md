# APItrain Cloud (Next.js Control Plane)

`apitrain.cloud` is the control-plane app for OpenAPI-to-MCP generation.

## Responsibilities

- Passwordless OTP login
- API CRUD
- OpenAPI validation/import
- MCP tool generation + storage
- API key management
- Dashboard UI (shadcn-style components)

This app does **not** implement MCP protocol or tool execution. Those belong to `mcp.apitrain.cloud` (FastAPI MCP server).

## Stack

- Next.js App Router + TypeScript
- Prisma + MongoDB
- Redis (OTP rate limiting)
- JWT auth via HTTP-only cookie
- Nodemailer SMTP for OTP email
- Tailwind + shadcn-style UI primitives

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create env file:

```bash
cp .env.example .env
```

3. Configure:

- `DATABASE_URL`
- `JWT_SECRET`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` (optional in local; logs OTP to console if unset)
- `REDIS_URL` (optional fallback disables OTP throttling)

4. Generate Prisma client:

```bash
npx prisma generate
```

5. Run app:

```bash
npm run dev
```

## Core Routes

- `POST /api/auth/request-otp`
- `POST /api/auth/verify-otp`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `POST /api/auth/regenerate-api-key`
- `GET/POST /api/apis`
- `GET/DELETE /api/apis/:id`
- `POST /api/apis/:id/import`

## OpenAPI Import Rules

- max payload size: 1MB
- only JSON accepted
- only OpenAPI 3.x accepted
- external `$ref` rejected

Import creates endpoint metadata and generated MCP tool records per operation.
