import { Router } from 'express';
import { createOrder, getOrder, listOrders } from '../controllers/orderController.js';
import { protect, admin } from '../middleware/auth.js';

const router = Router();

router.post('/', createOrder);
router.get('/:id', getOrder);
router.get('/', protect, admin, listOrders);

export default router;
