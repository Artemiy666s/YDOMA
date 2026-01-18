import pool from '../database/connection';
import { Store } from '../types/store';

export class StoresRepository {
  async findAll(): Promise<Store[]> {
    const [rows] = await pool.execute(
      'SELECT id, name, address, phone, hours, lat, lng FROM stores ORDER BY name'
    );
    return (rows as any[]).map(this.mapRowToStore);
  }

  async findById(id: number): Promise<Store | null> {
    const [rows] = await pool.execute(
      'SELECT id, name, address, phone, hours, lat, lng FROM stores WHERE id = ?',
      [id]
    );
    const result = rows as any[];
    if (result.length === 0) return null;
    return this.mapRowToStore(result[0]);
  }

  async create(store: Omit<Store, 'id'>): Promise<Store> {
    const [result] = await pool.execute(
      'INSERT INTO stores (name, address, phone, hours, lat, lng) VALUES (?, ?, ?, ?, ?, ?)',
      [store.name, store.address, store.phone, store.hours, store.lat || null, store.lng || null]
    );
    const insertId = (result as any).insertId;
    return { id: insertId.toString(), ...store };
  }

  async update(id: number, store: Partial<Omit<Store, 'id'>>): Promise<boolean> {
    const fields: string[] = [];
    const values: any[] = [];

    if (store.name) {
      fields.push('name = ?');
      values.push(store.name);
    }
    if (store.address) {
      fields.push('address = ?');
      values.push(store.address);
    }
    if (store.phone) {
      fields.push('phone = ?');
      values.push(store.phone);
    }
    if (store.hours) {
      fields.push('hours = ?');
      values.push(store.hours);
    }
    if (store.lat !== undefined) {
      fields.push('lat = ?');
      values.push(store.lat);
    }
    if (store.lng !== undefined) {
      fields.push('lng = ?');
      values.push(store.lng);
    }

    if (fields.length === 0) return false;

    values.push(id);
    const [result] = await pool.execute(
      `UPDATE stores SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    return (result as any).affectedRows > 0;
  }

  async delete(id: number): Promise<boolean> {
    const [result] = await pool.execute('DELETE FROM stores WHERE id = ?', [id]);
    return (result as any).affectedRows > 0;
  }

  private mapRowToStore(row: any): Store {
    return {
      id: row.id.toString(),
      name: row.name,
      address: row.address,
      phone: row.phone,
      hours: row.hours,
      lat: row.lat ? parseFloat(row.lat) : undefined,
      lng: row.lng ? parseFloat(row.lng) : undefined,
    };
  }
}

export default new StoresRepository();
