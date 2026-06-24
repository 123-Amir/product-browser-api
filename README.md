# 🚀 Product Browser API

A production-ready REST API for browsing large product catalogs using **Node.js, Express, TypeScript, Prisma, and PostgreSQL**. The API is designed to efficiently handle **200,000+ products** while ensuring consistent pagination even when new products are inserted during browsing sessions.

---

## ✨ Features

* Cursor-based pagination (No OFFSET)
* PostgreSQL + Prisma ORM
* TypeScript with strict type safety
* Category filtering
* Product details endpoint
* Structured error handling
* Request logging middleware
* Production-ready architecture
* Supabase PostgreSQL integration
* Easily deployable with Docker and Render

---

## 🏗️ Tech Stack

| Technology            | Purpose               |
| --------------------- | --------------------- |
| Node.js               | Runtime Environment   |
| Express.js            | REST API Framework    |
| TypeScript            | Type Safety           |
| Prisma ORM            | Database Access Layer |
| PostgreSQL (Supabase) | Database              |
| Docker                | Containerization      |
| Render                | Deployment            |

---

# 📌 Problem Statement

Build a highly performant product catalog API that can serve **200,000+ products** while users are actively browsing. The system must avoid duplicate and missing records even when products are inserted or deleted during pagination.

---

# 🏛️ Architecture

```text
Client
   ↓
Express Routes
   ↓
Controllers
   ↓
Services (Business Logic)
   ↓
Prisma ORM
   ↓
PostgreSQL (Supabase)
```

---

# 📂 Project Structure

```text
src/
├── controllers/
│   └── productController.ts
├── middleware/
│   ├── errorHandler.ts
│   ├── requestLogger.ts
│   └── validation.ts
├── prisma/
│   ├── client.ts
│   ├── generated/
│   └── schema.prisma
├── routes/
│   └── productRoutes.ts
├── services/
│   └── productService.ts
├── types/
│   └── index.ts
└── index.ts
```

---

# ⚡ Why PostgreSQL?

* ACID compliance for data consistency
* Efficient B-Tree indexes
* Excellent support for range queries
* Mature ecosystem and tooling
* Hosted options like Supabase and Neon
* Reliable under concurrent read/write operations

---

# ⚡ Why Cursor-Based Pagination?

### Problem with OFFSET Pagination

Suppose a user requests:

```text
Page 1 → Products 0-19
```

While the user is browsing, five new products are inserted.

Now:

```text
Page 2 → OFFSET 20
```

Some products shift positions, causing:

* Duplicate products
* Missing products
* Inconsistent browsing experience

---

### Solution

The API uses a cursor consisting of:

```text
(createdAt, id)
```

encoded as Base64.

Query:

```sql
WHERE
created_at < cursor.createdAt
OR
(
  created_at = cursor.createdAt
  AND id < cursor.id
)
```

This acts as an absolute bookmark instead of a row count, preventing duplicates and skipped records.

---

# 📊 Database Schema

## Product

| Field      | Type          |
| ---------- | ------------- |
| id         | UUID          |
| name       | VARCHAR(255)  |
| category   | VARCHAR(100)  |
| price      | DECIMAL(10,2) |
| created_at | TIMESTAMPTZ   |
| updated_at | TIMESTAMPTZ   |

---

# 📈 Index Strategy

| Index                               | Columns                           | Purpose             |
| ----------------------------------- | --------------------------------- | ------------------- |
| idx_products_created_at_id          | createdAt DESC, id DESC           | Product listing     |
| idx_products_category               | category                          | Category filtering  |
| idx_products_category_created_at_id | category, createdAt DESC, id DESC | Filtered pagination |

These indexes match the query ORDER BY clauses, allowing PostgreSQL to perform highly efficient index scans.

---

# ⚙️ Performance Optimizations

* Maximum page size: 100 records
* Cursor validation before querying
* Fetches one extra row to determine `hasMore`
* Composite indexes for pagination
* Connection pooling through Prisma
* No OFFSET-based queries
* Type-safe database access

---

# 🌱 Seed Data Generation

The database can be seeded with **200,000 products** using:

```sql
INSERT ... SELECT generate_series()
```

Each product contains:

* Random name
* Random category
* Random price
* Random created date
* Random updated date

The operation completes in only a few seconds because PostgreSQL performs it as a single set-based query.

---

# 🔌 API Endpoints

## Health Check

```http
GET /health
```

Response:

```json
{
  "status": "ok"
}
```

---

## List Products

```http
GET /products
```

Optional Query Parameters:

| Parameter | Description           |
| --------- | --------------------- |
| limit     | Number of products    |
| cursor    | Cursor for pagination |
| category  | Filter by category    |

---

## Product Details

```http
GET /products/:id
```

---

## Categories

```http
GET /products/categories
```

---

# 🧪 Running Locally

## Clone Repository

```bash
git clone https://github.com/123-Amir/product-browser-api.git
cd product-browser-api
```
## Install Dependencies

```bash
npm install
```
## Generate Prisma Client
```bash
npx prisma generate --schema=src/prisma/schema.prisma
```
## Push Database Schema

```bash
npx prisma db push --schema=src/prisma/schema.prisma
```

## Build Project

```bash
npm run build
```

## Start Server

```bash
npm start
```

---

# 📜 Available Scripts

| Script        | Description              |
| ------------- | ------------------------ |
| npm run dev   | Start development server |
| npm run build | Compile TypeScript       |
| npm start     | Start production server  |
| npm run lint  | Type-check project       |

---

# 🚀 Future Improvements

* Redis caching
* Full-text product search
* Swagger/OpenAPI documentation
* Rate limiting
* Monitoring and metrics
* WebSocket live updates
* Authentication and authorization
---
# 🤖 AI Usage During Development
AI was used as a development assistant for:

* Architecture brainstorming
* Prisma schema generation
* Express boilerplate generation
* Error handling strategies
* Documentation writing
* Deployment configuration

All implementation decisions, debugging, testing, and final integration were performed manually.
---
# 👨‍💻 Author
**Amir Hussain**
Bachelor of Technology (Computer Science and Engineering)
Built with ❤️ using Node.js, TypeScript, Prisma, and PostgreSQL.
