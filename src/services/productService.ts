import prisma from '../prisma/client';
import { Product, PaginatedProducts } from '../types';

/**
 * Why cursor-based pagination avoids duplicate and missing products:
 *
 * Problem with OFFSET pagination:
 * When a user is browsing page 1 (products 0-20) and new products are inserted
 * at the top (newest first), by the time they request page 2 (OFFSET 20), the
 * dataset has shifted. The products that were at positions 0-19 have moved to
 * positions 20-39, so page 2 would contain the same products the user already saw.
 * Conversely, if products are deleted, OFFSET 20 skips over 20 products but the
 * products at positions 20+ shift up, causing gaps (missing products).
 *
 * How cursor-based pagination solves this:
 * Instead of skipping a number of rows with OFFSET, we encode the last seen
 * sort key into a cursor (e.g., "created_at:xxxx,id:yyyy"). The next query
 * uses a WHERE clause to fetch only products that come AFTER that point in the
 * sort order. Even if new products are inserted or deleted, the WHERE clause
 * still starts from the exact same position in the sorted list, so no product
 * is duplicated or skipped. The cursor is an absolute bookmark in the sort
 * order, not a relative count like OFFSET.
 */

interface CursorPayload {
  createdAt: string;
  id: string;
}

function encodeCursor(createdAt: Date, id: string): string {
  const payload: CursorPayload = { createdAt: createdAt.toISOString(), id };
  return Buffer.from(JSON.stringify(payload)).toString('base64url');
}

function decodeCursor(cursor: string): CursorPayload {
  try {
    const raw = Buffer.from(cursor, 'base64url').toString('utf-8');
    const parsed = JSON.parse(raw) as CursorPayload;
    if (!parsed.createdAt || !parsed.id) {
      throw new Error('Invalid cursor structure');
    }
    return parsed;
  } catch {
    throw new Error('Invalid cursor');
  }
}

function serializeProduct(product: any): Product {
  return {
    id: product.id,
    name: product.name,
    category: product.category,
    price: product.price.toString(),
    createdAt: product.createdAt.toISOString(),
    updatedAt: product.updatedAt.toISOString(),
  };
}

export async function getProducts(
  limit: number = 20,
  cursor?: string,
  category?: string
): Promise<PaginatedProducts> {
  const take = Math.min(Math.max(limit, 1), 100);

  const where: any = {};

  if (category) {
    where.category = category;
  }

  if (cursor) {
    const { createdAt, id } = decodeCursor(cursor);
    // Cursor pagination: fetch rows that come AFTER the cursor in sort order.
    // Sort order is created_at DESC, id DESC.
    // A row is "after" the cursor if:
    //   its created_at < cursor.created_at, OR
    //   its created_at == cursor.created_at AND its id < cursor.id
    where.OR = [
      { createdAt: { lt: new Date(createdAt) } },
      {
        createdAt: { equals: new Date(createdAt) },
        id: { lt: id },
      },
    ];
  }

  // We fetch one extra row to determine if there are more pages.
  const products = await prisma.product.findMany({
    where,
    orderBy: [
      { createdAt: 'desc' },
      { id: 'desc' },
    ],
    take: take + 1,
  });

  const hasMore = products.length > take;
  const data = hasMore ? products.slice(0, take) : products;

  let nextCursor: string | null = null;
  if (data.length > 0 && hasMore) {
    const last = data[data.length - 1];
    nextCursor = encodeCursor(last.createdAt, last.id);
  }

  return {
    data: data.map(serializeProduct),
    nextCursor,
    hasMore,
  };
}

export async function getProductById(id: string): Promise<Product | null> {
  const product = await prisma.product.findUnique({
    where: { id },
  });
  if (!product) return null;
  return serializeProduct(product);
}

export async function getCategories(): Promise<string[]> {
  const result = await prisma.product.groupBy({
    by: ['category'],
    orderBy: { category: 'asc' },
  });
  return result.map((r) => r.category);
}
