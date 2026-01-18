import express from 'express';
import vacanciesRepository from '../repositories/vacanciesRepository';

const router = express.Router();

// Получить все активные вакансии
router.get('/', async (_req, res) => {
  try {
    const vacancies = await vacanciesRepository.findAllActive();
    res.json({ success: true, data: vacancies });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Получить вакансию по ID
router.get('/:id', async (req, res) => {
  try {
    const vacancy = await vacanciesRepository.findById(Number(req.params.id));
    if (!vacancy || !vacancy.isActive) {
      return res.status(404).json({ success: false, message: 'Вакансия не найдена' });
    }
    res.json({ success: true, data: vacancy });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
