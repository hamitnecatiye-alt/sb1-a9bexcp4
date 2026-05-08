import { getDB } from './db';

export async function exportAllData(): Promise<string> {
  const db = await getDB();
  const topics = await db.getAll('topics');
  const reviews = await db.getAll('reviews');
  const buildings = await db.getAll('buildings');
  const settings = await db.getAll('settings');

  const data = {
    version: 1,
    exportedAt: new Date().toISOString(),
    topics,
    reviews,
    buildings,
    settings,
  };

  return JSON.stringify(data, null, 2);
}

export function downloadJson(jsonStr: string, filename: string): void {
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
