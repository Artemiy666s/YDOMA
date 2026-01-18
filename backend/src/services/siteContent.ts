import fs from 'fs';
import path from 'path';

const contentPath = path.join(__dirname, '..', 'data', 'siteContent.json');

export function readSiteContent(): Record<string, any> {
  const raw = fs.readFileSync(contentPath, 'utf-8');
  return JSON.parse(raw);
}

export function writeSiteContent(content: Record<string, any>): Record<string, any> {
  fs.writeFileSync(contentPath, JSON.stringify(content, null, 2), 'utf-8');
  return content;
}
