import { Request, Response } from 'express';
import { getProducts, getProductById, getCategories } from '../services/productService';

export async function listProducts(req: Request, res: Response) {
  const limit = parseInt(req.query.limit as string, 10) || 20;
  const cursor = req.query.cursor as string | undefined;
  const category = req.query.category as string | undefined;

  const result = await getProducts(limit, cursor, category);
  res.json(result);
}

export async function getProduct(req: Request, res: Response) {
  const { id } = req.params;
  const product = await getProductById(id);
  if (!product) {
    res.status(404).json({ error: 'Product not found' });
    return;
  }
  res.json(product);
}

export async function listCategories(req: Request, res: Response) {
  const categories = await getCategories();
  res.json({ categories });
}

export async function healthCheck(req: Request, res: Response) {
  res.json({ status: 'ok' });
}
