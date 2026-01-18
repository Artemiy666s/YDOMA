import pool from '../database/connection';

export class NewsletterRepository {
  async subscribe(email: string): Promise<boolean> {
    try {
      await pool.execute(
        'INSERT INTO newsletter_subscribers (email) VALUES (?) ON DUPLICATE KEY UPDATE is_active = TRUE, unsubscribed_at = NULL',
        [email]
      );
      return true;
    } catch (error) {
      console.error('Error subscribing email:', error);
      return false;
    }
  }

  async unsubscribe(email: string): Promise<boolean> {
    const [result] = await pool.execute(
      'UPDATE newsletter_subscribers SET is_active = FALSE, unsubscribed_at = CURRENT_TIMESTAMP WHERE email = ?',
      [email]
    );
    return (result as any).affectedRows > 0;
  }

  async isSubscribed(email: string): Promise<boolean> {
    const [rows] = await pool.execute(
      'SELECT id FROM newsletter_subscribers WHERE email = ? AND is_active = TRUE',
      [email]
    );
    return (rows as any[]).length > 0;
  }

  async getAllActive(): Promise<string[]> {
    const [rows] = await pool.execute(
      'SELECT email FROM newsletter_subscribers WHERE is_active = TRUE'
    );
    return (rows as any[]).map((row) => row.email);
  }
}

export default new NewsletterRepository();
