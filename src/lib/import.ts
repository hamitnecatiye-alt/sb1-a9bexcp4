import { getDB } from './db';

interface ImportData {
  version: number;
  topics: any[];
  reviews: any[];
  buildings: any[];
  settings: any[];
}

export async function importAllData(jsonStr: string, mode: 'replace' | 'merge'): Promise<void> {
  const data: ImportData = JSON.parse(jsonStr);

  if (!data.topics || !data.reviews || !data.buildings) {
    throw new Error('Gecersiz dosya formati');
  }

  const db = await getDB();

  if (mode === 'replace') {
    const tx = db.transaction(['topics', 'reviews', 'buildings', 'settings'], 'readwrite');
    await tx.objectStore('topics').clear();
    await tx.objectStore('reviews').clear();
    await tx.objectStore('buildings').clear();
    await tx.objectStore('settings').clear();
    await tx.done;
  }

  const tx = db.transaction(['topics', 'reviews', 'buildings', 'settings'], 'readwrite');
  for (const topic of data.topics) {
    await tx.objectStore('topics').put(topic);
  }
  for (const review of data.reviews) {
    await tx.objectStore('reviews').put(review);
  }
  for (const building of data.buildings) {
    await tx.objectStore('buildings').put(building);
  }
  if (data.settings) {
    for (const setting of data.settings) {
      await tx.objectStore('settings').put(setting);
    }
  }
  await tx.done;
}
