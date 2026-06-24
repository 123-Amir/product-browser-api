# API Documentation

## Base URL
`http://localhost:3000` (local) or your deployed Render URL.

## Endpoints

### GET /health
Health check endpoint.

**Response:**
```json
{
  "status": "ok"
}
```

### GET /products
List products with cursor-based pagination.

**Query Parameters:**
| Parameter | Type   | Required | Description |
|-----------|--------|----------|-------------|
| limit     | number | No       | Items per page (1-100, default 20) |
| cursor    | string | No       | Base64-encoded cursor from previous response |
| category  | string | No       | Filter by category |

**Response:**
```json
{
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "name": "Wireless Headphones",
      "category": "Electronics",
      "price": "99.99",
      "createdAt": "2024-06-23T10:00:00.000Z",
      "updatedAt": "2024-06-23T10:00:00.000Z"
    }
  ],
  "nextCursor": "eyJjcmVhdGVkQXQiOiIyMDI0LTA2LTIzVDEwOjAwOjAwLjAwMFoiLCJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9",
  "hasMore": true
}
```

### GET /products/categories
List all available categories.

**Response:**
```json
{
  "categories": ["Electronics", "Clothing", "Books", "Furniture", "Sports", "Grocery"]
}
```

### GET /products/:id
Get a single product by ID.

**Response:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "Wireless Headphones",
  "category": "Electronics",
  "price": "99.99",
  "createdAt": "2024-06-23T10:00:00.000Z",
  "updatedAt": "2024-06-23T10:00:00.000Z"
}
```

**Error Response (404):**
```json
{
  "error": "Product not found"
}
```

## Pagination Flow

1. First request: `GET /products?limit=20`
2. If `hasMore: true`, use `nextCursor` for the next page
3. Next request: `GET /products?limit=20&cursor=<nextCursor>`
4. Repeat until `hasMore: false`

## Error Codes
| Status | Meaning |
|--------|---------|
| 400    | Bad request (invalid limit, cursor) |
| 404    | Product not found |
| 500    | Internal server error |
