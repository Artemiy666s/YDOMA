import express from 'express';
import { readSiteContent } from '../services/siteContent';

const router = express.Router();

router.get('/', (_req, res) => {
  const content = readSiteContent();
  res.json({ success: true, data: content });
});

export default router;
