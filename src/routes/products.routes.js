import { Router } from 'express';
import { getAllProducts, getProductById, createProduct, deleteProduct } from '../controllers/products.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/api/products', authMiddleware, getAllProducts);
router.get('/api/products/:id', authMiddleware, getProductById);
router.post('/api/products/create', authMiddleware, createProduct);
router.delete('/api/products/:id', authMiddleware, deleteProduct);

export default router;
