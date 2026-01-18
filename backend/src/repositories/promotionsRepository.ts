import pool from '../database/connection';
import { Promotion } from '../types/promotion';

export class PromotionsRepository {
  async findAll(filters?: { category?: string; sort?: string }): Promise<Promotion[]> {
    let query = `
      SELECT 
        p.id, 
        p.name, 
        p.image, 
        p.discount, 
        p.old_price, 
        p.new_price, 
        p.unit, 
        p.tag, 
        pc.slug as category
      FROM promotions p
      INNER JOIN promotion_categories pc ON p.category_id = pc.id
      WHERE p.is_active = TRUE
        AND (p.start_date IS NULL OR p.start_date <= CURDATE())
        AND (p.end_date IS NULL OR p.end_date >= CURDATE())
    `;
    const params: any[] = [];

    if (filters?.category && filters.category !== 'all') {
      query += ' AND pc.slug = ?';
      params.push(filters.category);
    }

    if (filters?.sort === 'discount') {
      query += ' ORDER BY p.discount DESC';
    } else {
      query += ' ORDER BY p.created_at DESC';
    }

    const [rows] = await pool.execute(query, params);
    return (rows as any[]).map(this.mapRowToPromotion);
  }

  async findById(id: number): Promise<Promotion | null> {
    const [rows] = await pool.execute(
      `SELECT 
        p.id, 
        p.name, 
        p.image, 
        p.discount, 
        p.old_price, 
        p.new_price, 
        p.unit, 
        p.tag, 
        pc.slug as category
      FROM promotions p
      INNER JOIN promotion_categories pc ON p.category_id = pc.id
      WHERE p.id = ?`,
      [id]
    );
    const result = rows as any[];
    if (result.length === 0) return null;
    return this.mapRowToPromotion(result[0]);
  }

  async findByCategory(categorySlug: string): Promise<Promotion[]> {
    const [rows] = await pool.execute(
      `SELECT 
        p.id, 
        p.name, 
        p.image, 
        p.discount, 
        p.old_price, 
        p.new_price, 
        p.unit, 
        p.tag, 
        pc.slug as category
      FROM promotions p
      INNER JOIN promotion_categories pc ON p.category_id = pc.id
      WHERE pc.slug = ? 
        AND p.is_active = TRUE
        AND (p.start_date IS NULL OR p.start_date <= CURDATE())
        AND (p.end_date IS NULL OR p.end_date >= CURDATE())
      ORDER BY p.created_at DESC`,
      [categorySlug]
    );
    return (rows as any[]).map(this.mapRowToPromotion);
  }

  async findAllAdmin(): Promise<(Promotion & {
    startDate?: string | null;
    endDate?: string | null;
    isActive: boolean;
  })[]> {
    const [rows] = await pool.execute(
      `SELECT 
        p.id, 
        p.name, 
        p.image, 
        p.discount, 
        p.old_price, 
        p.new_price, 
        p.unit, 
        p.tag, 
        pc.slug as category,
        p.start_date,
        p.end_date,
        p.is_active
      FROM promotions p
      INNER JOIN promotion_categories pc ON p.category_id = pc.id
      ORDER BY p.created_at DESC`
    );
    return (rows as any[]).map((row) => ({
      ...this.mapRowToPromotion(row),
      startDate: row.start_date ? row.start_date.toISOString?.() || row.start_date : row.start_date,
      endDate: row.end_date ? row.end_date.toISOString?.() || row.end_date : row.end_date,
      isActive: Boolean(row.is_active),
    }));
  }

  async create(promotion: Omit<Promotion, 'id'>): Promise<Promotion> {
    // Получаем category_id по slug
    const [categoryRows] = await pool.execute(
      'SELECT id FROM promotion_categories WHERE slug = ?',
      [promotion.category]
    );
    const categoryId = (categoryRows as any[])[0]?.id;
    if (!categoryId) {
      throw new Error(`Category ${promotion.category} not found`);
    }

    const [result] = await pool.execute(
      'INSERT INTO promotions (name, image, discount, old_price, new_price, unit, tag, category_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [
        promotion.name,
        promotion.image,
        promotion.discount,
        promotion.oldPrice,
        promotion.newPrice,
        promotion.unit,
        promotion.tag || null,
        categoryId,
      ]
    );
    const insertId = (result as any).insertId;
    return { id: insertId.toString(), ...promotion };
  }

  async createAdmin(promotion: Omit<Promotion, 'id'> & {
    startDate?: string;
    endDate?: string;
    isActive?: boolean;
  }): Promise<Promotion> {
    const [categoryRows] = await pool.execute(
      'SELECT id FROM promotion_categories WHERE slug = ?',
      [promotion.category]
    );
    const categoryId = (categoryRows as any[])[0]?.id;
    if (!categoryId) {
      throw new Error(`Category ${promotion.category} not found`);
    }

    const [result] = await pool.execute(
      `INSERT INTO promotions (name, image, discount, old_price, new_price, unit, tag, category_id, start_date, end_date, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        promotion.name,
        promotion.image,
        promotion.discount,
        promotion.oldPrice,
        promotion.newPrice,
        promotion.unit,
        promotion.tag || null,
        categoryId,
        promotion.startDate || null,
        promotion.endDate || null,
        promotion.isActive !== undefined ? promotion.isActive : true,
      ]
    );
    const insertId = (result as any).insertId;
    return { id: insertId.toString(), ...promotion };
  }

  async updateAdmin(id: number, promotion: Partial<Omit<Promotion, 'id'>> & {
    startDate?: string | null;
    endDate?: string | null;
    isActive?: boolean;
  }): Promise<boolean> {
    const fields: string[] = [];
    const values: any[] = [];

    if (promotion.name) {
      fields.push('name = ?');
      values.push(promotion.name);
    }
    if (promotion.image !== undefined) {
      fields.push('image = ?');
      values.push(promotion.image);
    }
    if (promotion.discount !== undefined) {
      fields.push('discount = ?');
      values.push(promotion.discount);
    }
    if (promotion.oldPrice !== undefined) {
      fields.push('old_price = ?');
      values.push(promotion.oldPrice);
    }
    if (promotion.newPrice !== undefined) {
      fields.push('new_price = ?');
      values.push(promotion.newPrice);
    }
    if (promotion.unit !== undefined) {
      fields.push('unit = ?');
      values.push(promotion.unit);
    }
    if (promotion.tag !== undefined) {
      fields.push('tag = ?');
      values.push(promotion.tag || null);
    }
    if (promotion.category) {
      const [categoryRows] = await pool.execute(
        'SELECT id FROM promotion_categories WHERE slug = ?',
        [promotion.category]
      );
      const categoryId = (categoryRows as any[])[0]?.id;
      if (!categoryId) {
        throw new Error(`Category ${promotion.category} not found`);
      }
      fields.push('category_id = ?');
      values.push(categoryId);
    }
    if (promotion.startDate !== undefined) {
      fields.push('start_date = ?');
      values.push(promotion.startDate || null);
    }
    if (promotion.endDate !== undefined) {
      fields.push('end_date = ?');
      values.push(promotion.endDate || null);
    }
    if (promotion.isActive !== undefined) {
      fields.push('is_active = ?');
      values.push(promotion.isActive);
    }

    if (fields.length === 0) return false;
    values.push(id);
    const [result] = await pool.execute(
      `UPDATE promotions SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    return (result as any).affectedRows > 0;
  }

  async delete(id: number): Promise<boolean> {
    const [result] = await pool.execute('DELETE FROM promotions WHERE id = ?', [id]);
    return (result as any).affectedRows > 0;
  }

  private mapRowToPromotion(row: any): Promotion {
    return {
      id: row.id.toString(),
      name: row.name,
      image: row.image || '🛍️',
      discount: row.discount,
      oldPrice: parseFloat(row.old_price),
      newPrice: parseFloat(row.new_price),
      unit: row.unit,
      tag: row.tag || undefined,
      category: row.category,
    };
  }
}

export default new PromotionsRepository();
