import { Request, Response } from 'express';
import promotionsRepository from '../repositories/promotionsRepository';
import { promotionsData } from '../data/promotions';

export const getPromotions = async (req: Request, res: Response) => {
  try {
    const { category, sort } = req.query;
    const filters: { category?: string; sort?: string } = {};
    
    if (category && typeof category === 'string') {
      filters.category = category;
    }
    if (sort && typeof sort === 'string') {
      filters.sort = sort;
    }

    const promotions = await promotionsRepository.findAll(filters);
    
    res.json({
      success: true,
      data: promotions,
      count: promotions.length
    });
  } catch (error) {
    console.error('Error fetching promotions from DB, using fallback data:', error);
    // Fallback на моковые данные
    let filtered = [...promotionsData];
    if (category && category !== 'all' && typeof category === 'string') {
      filtered = filtered.filter(p => p.category === category);
    }
    if (sort === 'discount') {
      filtered.sort((a, b) => b.discount - a.discount);
    }
    res.json({
      success: true,
      data: filtered,
      count: filtered.length,
      fallback: true
    });
  }
};

export const getPromotionById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const promotionId = parseInt(id);
    
    if (isNaN(promotionId)) {
      return res.status(400).json({
        success: false,
        message: 'Неверный ID акции'
      });
    }

    const promotion = await promotionsRepository.findById(promotionId);
    
    if (!promotion) {
      return res.status(404).json({
        success: false,
        message: 'Акция не найдена'
      });
    }
    
    res.json({
      success: true,
      data: promotion
    });
  } catch (error) {
    console.error('Error fetching promotion:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка при получении акции'
    });
  }
};

export const getPromotionsByCategory = async (req: Request, res: Response) => {
  try {
    const { category } = req.params;
    const promotions = await promotionsRepository.findByCategory(category);
    
    res.json({
      success: true,
      data: promotions,
      count: promotions.length
    });
  } catch (error) {
    console.error('Error fetching promotions by category:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка при получении акций по категории'
    });
  }
};
