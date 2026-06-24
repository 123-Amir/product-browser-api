import { Router } from 'express';
import { listProducts, getProduct, listCategories, healthCheck } from '../controllers/productController';
import { validateQueryParams } from '../middleware/validation';

const router = Router();

router.get('/health', healthCheck);
router.get('/products', validateQueryParams, listProducts);
router.get('/products/categories', listCategories);
router.get('/products/:id', getProduct);

export default router;
