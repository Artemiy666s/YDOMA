import { Request, Response } from 'express';
import storesRepository from '../repositories/storesRepository';

import { storesData } from '../data/stores';

export const getStores = async (req: Request, res: Response) => {
  try {
    const stores = await storesRepository.findAll();
    res.json({
      success: true,
      data: stores,
      count: stores.length
    });
  } catch (error) {
    console.error('Error fetching stores from DB, using fallback data:', error);
    // Fallback на моковые данные если БД недоступна
    res.json({
      success: true,
      data: storesData,
      count: storesData.length,
      fallback: true
    });
  }
};

export const getStoreById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const storeId = parseInt(id);
    
    if (isNaN(storeId)) {
      return res.status(400).json({
        success: false,
        message: 'Неверный ID магазина'
      });
    }

    const store = await storesRepository.findById(storeId);
    
    if (!store) {
      return res.status(404).json({
        success: false,
        message: 'Магазин не найден'
      });
    }
    
    res.json({
      success: true,
      data: store
    });
  } catch (error) {
    console.error('Error fetching store:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка при получении магазина'
    });
  }
};
