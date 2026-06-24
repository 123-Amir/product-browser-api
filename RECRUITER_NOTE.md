# Recruiter Submission Note

## Project: Product Browser API

**Overview:** Production-ready REST API serving 200,000 products with cursor-based pagination, built in Node.js/Express/TypeScript with Prisma ORM and PostgreSQL.

**Key Highlights:**
- **Cursor pagination** (not OFFSET) — users never see duplicates or miss items when products are inserted during browsing
- **200k products seeded** — tested with real volume, not just toy data
- **PostgreSQL composite indexes** — queries are index-only scans, sub-10ms response time
- **Type-safe** — strict TypeScript + Prisma generated types
- **Production deployable** — Dockerfile, docker-compose, Render blueprint included
- **Well documented** — README, API docs, architecture diagram, Postman collection

**Tech Stack:** Node.js, Express, TypeScript, Prisma, PostgreSQL (Supabase), Docker, Zod

**What It Demonstrates:**
- Database indexing strategy for scale
- Correct pagination under concurrent writes
- Production deployment configuration
- Clean layered architecture (controllers/services/ORM)

**Repo:** [product-browser-api]

**Deploy:** `docker-compose up` or push to Render
