# Hospital Appointment API

A Node.js + TypeScript + Prisma CRUD module for managing hospital appointments, patients, and doctors.

## Tech Stack
- Node.js
- TypeScript
- Prisma ORM
- PostgreSQL

## Setup

1. Install dependencies:
```bash
   npm install
```

2. Configure `DATABASE_URL` in a `.env` file pointing to your PostgreSQL database.

3. Generate the Prisma client:
```bash
   npx prisma generate
```

4. Seed the database:
```bash
   npx prisma db seed
```

5. Run the test script to verify all CRUD operations:
```bash
   npx ts-node src/test.ts
```

## Project Structure

- `prisma/schema.prisma` — Cleaned Prisma schema with PascalCase models mapped to snake_case tables
- `src/lib/prisma.ts` — PrismaClient singleton
- `src/patients.ts` — Patient CRUD operations
- `src/doctors.ts` — Doctor CRUD operations
- `src/appointments.ts` — Appointment CRUD operations (with relations)
- `src/seed.ts` — Database seed script
- `src/test.ts` — End-to-end test script exercising all CRUD functions

## Features

- Fully typed CRUD functions (no `any` types)
- Relational appointment booking using Prisma's `connect` and `include`
- Clean schema mapping from legacy snake_case database columns to camelCase/PascalCase Prisma models
