import { Request, Response } from 'express';
import newsletterRepository from '../repositories/newsletterRepository';

const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const subscribeNewsletter = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email обязателен для заполнения'
      });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Неверный формат email'
      });
    }

    const success = await newsletterRepository.subscribe(email.trim().toLowerCase());

    if (success) {
      res.json({
        success: true,
        message: 'Вы успешно подписались на рассылку!'
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Ошибка при подписке на рассылку'
      });
    }
  } catch (error) {
    console.error('Error subscribing to newsletter:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка при подписке на рассылку'
    });
  }
};
