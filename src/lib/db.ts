import { openDB, type IDBPDatabase } from 'idb';

export interface Topic {
  id: string;
  title: string;
  description: string;
  category: string;
  buildingType: BuildingType;
  createdAt: string;
  status: 'active' | 'archived';
}

export interface Review {
  id: string;
  topicId: string;
  reviewDay: 1 | 3 | 7 | 15 | 30;
  dueDate: string;
  status: 'pending' | 'completed' | 'skipped';
  completedAt: string | null;
  createdAt: string;
}

export interface Building {
  id: string;
  topicId: string;
  evolutionStage: number;
  buildingType: BuildingType;
  lastReviewDate: string | null;
  isFaded: boolean;
  positionX: number;
  positionY: number;
}

export type BuildingType = 'temple' | 'amphitheater' | 'tower' | 'column' | 'pyramid' | 'arch';

export interface AppSettings {
  id: string;
  timerMinutes: number;
  timerSound: 'bird' | 'cat' | 'anvil';
  soundEnabled: boolean;
}

export type TodayTask = {
  id: string;
  topicId: string;
  topicTitle: string;
  topicDescription: string;
  buildingType: BuildingType;
  reviewDay: number | null;
  dueDate: string;
  reviewId: string | null;
  evolutionStage: number;
  isFaded: boolean;
};

const DB_NAME = 'forgetting-curve-db';
const DB_VERSION = 1;

let dbInstance: IDBPDatabase | null = null;

export async function getDB(): Promise<IDBPDatabase> {
  if (dbInstance) return dbInstance;

  dbInstance = await openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('topics')) {
        const topicStore = db.createObjectStore('topics', { keyPath: 'id' });
        topicStore.createIndex('status', 'status', { unique: false });
      }
      if (!db.objectStoreNames.contains('reviews')) {
        const reviewStore = db.createObjectStore('reviews', { keyPath: 'id' });
        reviewStore.createIndex('topicId', 'topicId', { unique: false });
        reviewStore.createIndex('dueDate', 'dueDate', { unique: false });
        reviewStore.createIndex('status', 'status', { unique: false });
      }
      if (!db.objectStoreNames.contains('buildings')) {
        const buildingStore = db.createObjectStore('buildings', { keyPath: 'id' });
        buildingStore.createIndex('topicId', 'topicId', { unique: false });
      }
      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings', { keyPath: 'id' });
      }
    },
  });

  return dbInstance;
}
