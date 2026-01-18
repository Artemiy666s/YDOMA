import express from 'express';
import fs from 'fs';
import path from 'path';
import multer from 'multer';
import promotionsRepository from '../repositories/promotionsRepository';
import storesRepository from '../repositories/storesRepository';
import contactsRepository from '../repositories/contactsRepository';
import newsletterRepository from '../repositories/newsletterRepository';
import vacanciesRepository from '../repositories/vacanciesRepository';
import { issueAdminToken, requireAdmin, revokeAdminToken, validateAdminCredentials } from '../middleware/adminAuth';
import { readSiteContent, writeSiteContent } from '../services/siteContent';

const router = express.Router();

const uploadsDir = path.join(process.cwd(), '..', 'frontend', 'public', 'images', 'products');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadsDir),
    filename: (_req, file, cb) => {
      const safeName = file.originalname.replace(/[^a-zA-Z0-9.\-_]/g, '_');
      cb(null, `${Date.now()}-${safeName}`);
    },
  }),
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
      return;
    }
    cb(new Error('Only image files are allowed'));
  },
});

router.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!validateAdminCredentials(username, password)) {
    return res.status(401).json({ success: false, message: 'Неверный логин или пароль' });
  }
  const token = issueAdminToken();
  return res.json({ success: true, token });
});

router.post('/logout', requireAdmin, (req, res) => {
  const authHeader = req.headers.authorization || '';
  const [, token] = authHeader.split(' ');
  if (token) {
    revokeAdminToken(token);
  }
  return res.json({ success: true });
});

router.get('/me', requireAdmin, (_req, res) => {
  res.json({ success: true });
});

router.post('/upload', requireAdmin, upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'Файл не загружен' });
  }
  return res.json({ success: true, filename: req.file.filename });
});

// Promotions
router.get('/promotions', requireAdmin, async (req, res) => {
  try {
    const promotions = await promotionsRepository.findAllAdmin();
    res.json({ success: true, data: promotions });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/promotions', requireAdmin, async (req, res) => {
  try {
    const created = await promotionsRepository.createAdmin(req.body);
    res.json({ success: true, data: created });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
});

router.put('/promotions/:id', requireAdmin, async (req, res) => {
  try {
    const success = await promotionsRepository.updateAdmin(Number(req.params.id), req.body);
    res.json({ success });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
});

router.delete('/promotions/:id', requireAdmin, async (req, res) => {
  try {
    const success = await promotionsRepository.delete(Number(req.params.id));
    res.json({ success });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Stores
router.get('/stores', requireAdmin, async (_req, res) => {
  try {
    const stores = await storesRepository.findAll();
    res.json({ success: true, data: stores });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/stores', requireAdmin, async (req, res) => {
  try {
    const created = await storesRepository.create(req.body);
    res.json({ success: true, data: created });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
});

router.put('/stores/:id', requireAdmin, async (req, res) => {
  try {
    const success = await storesRepository.update(Number(req.params.id), req.body);
    res.json({ success });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
});

router.delete('/stores/:id', requireAdmin, async (req, res) => {
  try {
    const success = await storesRepository.delete(Number(req.params.id));
    res.json({ success });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Contacts
router.get('/contacts', requireAdmin, async (_req, res) => {
  try {
    const messages = await contactsRepository.findAll();
    res.json({ success: true, data: messages });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.put('/contacts/:id/status', requireAdmin, async (req, res) => {
  try {
    const success = await contactsRepository.updateStatus(Number(req.params.id), req.body.status);
    res.json({ success });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// Newsletter
router.get('/newsletter', requireAdmin, async (_req, res) => {
  try {
    const emails = await newsletterRepository.getAllActive();
    res.json({ success: true, data: emails });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Content
router.get('/content', requireAdmin, (_req, res) => {
  const content = readSiteContent();
  res.json({ success: true, data: content });
});

router.put('/content', requireAdmin, (req, res) => {
  try {
    const updated = writeSiteContent(req.body);
    res.json({ success: true, data: updated });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// Vacancies
router.get('/vacancies', requireAdmin, async (_req, res) => {
  try {
    const vacancies = await vacanciesRepository.findAll();
    res.json({ success: true, data: vacancies });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/vacancies', requireAdmin, async (req, res) => {
  try {
    const created = await vacanciesRepository.create(req.body);
    res.json({ success: true, data: created });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
});

router.put('/vacancies/:id', requireAdmin, async (req, res) => {
  try {
    const success = await vacanciesRepository.update(Number(req.params.id), req.body);
    res.json({ success });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
});

router.delete('/vacancies/:id', requireAdmin, async (req, res) => {
  try {
    const success = await vacanciesRepository.delete(Number(req.params.id));
    res.json({ success });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
