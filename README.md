# Character Management — Full-Stack (NestJS + Next.js + GraphQL)

A full-stack **Character Management Application** with:

- **Backend** (`/backend`): NestJS + GraphQL (Apollo) + Prisma + SQLite
- **Frontend** (`/frontend`): Next.js (App Router) + GraphQL Codegen + React Query + nuqs

All filtering and search happens **server-side via GraphQL**.

---

## Project structure

```
nestjs-task/
├── backend/         # NestJS GraphQL API
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   └── src/
│       ├── character/    # Resolver, service, model, DTOs, enums
│       ├── prisma/       # Prisma module + service
│       ├── app.module.ts
│       └── main.ts
└── frontend/        # Next.js app
    ├── codegen.ts
    └── src/
        ├── app/             # Layout, page, providers
        ├── components/      # CharacterExplorer, CharacterCard, Filters
        ├── graphql/         # .graphql operation files
        ├── generated/       # Codegen output (typed hooks)
        └── lib/             # graphql-request client
```

---

## 1) Backend — NestJS + Prisma + GraphQL

### Setup

```bash
cd backend
npm install
```

The `.env` file is already provided (uses SQLite at `prisma/dev.db`). Override `DATABASE_URL` and `PORT` if needed.

### Initialize the database and seed

```bash
npm run prisma:migrate   # creates SQLite DB and runs migrations
npm run prisma:seed      # inserts 22 sample characters
```

…or run both at once:

```bash
npm run db:setup
```

### Run

```bash
npm run start:dev   # watch mode
# or
npm run build && npm run start:prod
```

GraphQL endpoint and Playground: <http://localhost:4000/graphql>

### Schema

```graphql
type Character {
  id: ID!
  image: String!
  name: String!
  status: CharacterStatus!
  gender: CharacterGender!
  description: String!
}

enum CharacterStatus { ALIVE DEAD UNKNOWN }
enum CharacterGender { MALE FEMALE UNKNOWN }

input CharacterFilterInput {
  status: CharacterStatus
  gender: CharacterGender
  """Free-text search on name and description"""
  search: String
}

type Query {
  characters(filter: CharacterFilterInput): [Character!]!
  character(id: Int!): Character
}
```

### Try it

```graphql
query {
  characters(filter: { status: ALIVE, gender: FEMALE, search: "Smith" }) {
    id
    name
    status
    gender
    description
  }
}
```

---

## 2) Frontend — Next.js + Codegen + React Query + nuqs

### Setup

```bash
cd frontend
npm install
```

The `.env.local` already points to `http://localhost:4000/graphql`. Override
`NEXT_PUBLIC_GRAPHQL_ENDPOINT` if your backend runs elsewhere.

### Generate typed GraphQL hooks

The backend **must be running** for codegen (it introspects the live schema).

```bash
npm run codegen          # one-shot
npm run codegen:watch    # watch mode
```

Output: `src/generated/graphql.ts` — fully typed React Query hooks (`useCharactersQuery`).

> The generated file is regenerated whenever the schema or `.graphql` files
> change, so it does not need to be hand-edited.

### Run

```bash
npm run dev      # http://localhost:3000
# or
npm run build && npm run start
```

### Features

- Character grid with image, name, status (color-coded), gender, description
- **Filters**: status dropdown, gender dropdown, free-text search
- **URL sync via nuqs** — every filter is reflected in `?search=…&status=…&gender=…`,
  so the page is fully shareable and survives reloads
- **React Query** for fetching, caching, loading, and error states
- All filtering done **server-side**; the client never filters in JS
- Skeleton loaders + empty / error states + responsive layout

---

## Quick start (both)

```bash
# Terminal 1 — backend
cd backend
npm install
npm run db:setup
npm run start:dev

# Terminal 2 — frontend
cd frontend
npm install
npm run codegen
npm run dev
```

Open <http://localhost:3000>.

---

## Tech notes

- **Database**: SQLite (zero-setup). Swap to PostgreSQL by editing
  `backend/prisma/schema.prisma` (`provider = "postgresql"`) and updating
  `DATABASE_URL`.
- **Status / Gender enums** are stored as strings in SQLite and exposed as
  GraphQL enums via `@nestjs/graphql`'s `registerEnumType`.
- **Search** uses `OR` on `name` and `description` with `contains` (SQLite
  `LIKE`, case-insensitive by default for ASCII).
- **CORS** is enabled on the backend for any origin so the Next.js dev server
  can reach it without extra config.
- **GraphQL transport** uses `graphql-request` wrapped by codegen-generated
  `useQuery` hooks — no Apollo Client needed on the frontend.
