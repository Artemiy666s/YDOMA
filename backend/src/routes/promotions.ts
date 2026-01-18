import express from 'express';
import { getPromotions, getPromotionById, getPromotionsByCategory } from '../controllers/promotionsController';

const router = express.Router();

router.get('/', getPromotions);
router.get('/category/:category', getPromotionsByCategory);
router.get('/:id', getPromotionById);

export default router;
