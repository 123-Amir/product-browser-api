# Architecture Overview

## System Components

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│   Client    │────▶│   Express    │────▶│  PostgreSQL │
│  (Browser)  │     │     API      │     │   (Supabase)│
└─────────────┘     └──────────────┘     └─────────────┘
                           │
                           ▼
                    ┌──────────────┐
                    │   Prisma     │
                    │    Client    │
                    └──────────────┘
```

## Data Flow

1. **Request** → Express router validates query parameters
2. **Controller** → Calls service layer with parsed parameters
3. **Service** → Builds Prisma query with cursor-based `WHERE` clause
4. **Prisma** → Executes optimized SQL against PostgreSQL index
5. **Response** → Returns JSON with products + next cursor

## Cursor Pagination Logic

The cursor encodes `(createdAt, id)` as a base64url JSON blob. The next query uses:

```sql
WHERE (created_at < :cursor_createdAt)
   OR (created_at = :cursor_createdAt AND id < :cursor_id)
ORDER BY created_at DESC, id DESC
LIMIT :limit + 1
```

This guarantees stable pagination even when rows are inserted or deleted between requests.

## Index Strategy

| Index | Purpose |
|-------|---------|
| `idx_products_created_at_id` | Cursor pagination without category filter |
| `idx_products_category` | Category filtering (bitmap scan hint) |
| `idx_products_category_created_at_id` | Cursor pagination WITH category filter |

All indexes are B-tree, matching the exact sort order of the query.
