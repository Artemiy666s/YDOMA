import { Request, Response } from 'express';
import contactsRepository from '../repositories/contactsRepository';

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

// Простая валидация email
const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const submitContactForm = async (req: Request, res: Response) => {
  try {
    const { name, email, message }: ContactFormData = req.body;

    // Валидация
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Все поля обязательны для заполнения'
      });
    }

    if (name.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Имя должно содержать минимум 2 символа'
      });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Неверный формат email'
      });
    }

    if (message.trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Сообщение должно содержать минимум 10 символов'
      });
    }

    // Сохранение в БД
    await contactsRepository.create(name.trim(), email.trim().toLowerCase(), message.trim());

    res.json({
      success: true,
      message: 'Ваше сообщение успешно отправлено! Мы свяжемся с вами в ближайшее время.'
    });
  } catch (error) {
    console.error('Error submitting contact form:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка при отправке сообщения'
    });
  }
};
