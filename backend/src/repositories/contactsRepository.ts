import pool from '../database/connection';

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  message: string;
  status: 'new' | 'read' | 'replied';
  createdAt: Date;
}

export class ContactsRepository {
  async create(name: string, email: string, message: string): Promise<number> {
    const [result] = await pool.execute(
      'INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)',
      [name, email, message]
    );
    return (result as any).insertId;
  }

  async findAll(): Promise<ContactMessage[]> {
    const [rows] = await pool.execute(
      'SELECT id, name, email, message, status, created_at as createdAt FROM contact_messages ORDER BY created_at DESC'
    );
    return rows as ContactMessage[];
  }

  async findById(id: number): Promise<ContactMessage | null> {
    const [rows] = await pool.execute(
      'SELECT id, name, email, message, status, created_at as createdAt FROM contact_messages WHERE id = ?',
      [id]
    );
    const result = rows as any[];
    if (result.length === 0) return null;
    return result[0];
  }

  async updateStatus(id: number, status: 'new' | 'read' | 'replied'): Promise<boolean> {
    const [result] = await pool.execute(
      'UPDATE contact_messages SET status = ? WHERE id = ?',
      [status, id]
    );
    return (result as any).affectedRows > 0;
  }
}

export default new ContactsRepository();
