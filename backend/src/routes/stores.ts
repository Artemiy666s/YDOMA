import express from 'express';
import { getStores, getStoreById } from '../controllers/storesController';

const router = express.Router();

router.get('/', getStores);
router.get('/:id', getStoreById);

export default router;
