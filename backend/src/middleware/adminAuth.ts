import crypto from 'crypto';
import { Request, Response, NextFunction } from 'express';

const activeTokens = new Set<string>();

const ADMIN_USER = process.env.ADMIN_USER || 'Ydoma.by';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'AlipovVallery767';

export function validateAdminCredentials(username: string, password: string): boolean {
  return username === ADMIN_USER && password === ADMIN_PASSWORD;
}

export function issueAdminToken(): string {
  const token = crypto.randomBytes(24).toString('hex');
  activeTokens.add(token);
  return token;
}

export function revokeAdminToken(token: string): void {
  activeTokens.delete(token);
}

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization || '';
  const [, token] = authHeader.split(' ');
  if (!token || !activeTokens.has(token)) {
    res.status(401).json({ success: false, message: 'Unauthorized' });
    return;
  }
  next();
}
