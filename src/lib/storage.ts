import { getDB, type Topic, type Review, type Building, type AppSettings, type TodayTask, type BuildingType } from './db';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
}

function todayStr(): string {
  return new Date().toISOString().split('T')[0];
}

function addDays(dateStr: string, days: number): string {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

// --- Topics ---

export async function getAllTopics(): Promise<Topic[]> {
  const db = await getDB();
  return db.getAll('topics');
}

export async function getActiveTopics(): Promise<Topic[]> {
  const db = await getDB();
  const all = await db.getAll('topics');
  return all.filter((t: Topic) => t.status === 'active');
}

export async function addTopic(title: string, description: string, category: string, buildingType: BuildingType): Promise<Topic> {
  const db = await getDB();
  const today = todayStr();
  const topic: Topic = {
    id: generateId(),
    title,
    description,
    category,
    buildingType,
    createdAt: today,
    status: 'active',
  };
  await db.put('topics', topic);

  // Create reviews for 1, 3, 7, 15, 30 days
  const reviewDays: (1 | 3 | 7 | 15 | 30)[] = [1, 3, 7, 15, 30];
  for (const day of reviewDays) {
    const review: Review = {
      id: generateId(),
      topicId: topic.id,
      reviewDay: day,
      dueDate: addDays(today, day),
      status: 'pending',
      completedAt: null,
      createdAt: today,
    };
    await db.put('reviews', review);
  }

  // Create building at evolution 0
  const building: Building = {
    id: generateId(),
    topicId: topic.id,
    evolutionStage: 0,
    buildingType,
    lastReviewDate: null,
    isFaded: false,
    positionX: 10 + Math.random() * 80,
    positionY: 30 + Math.random() * 40,
  };
  await db.put('buildings', building);

  return topic;
}

export async function updateTopic(topic: Topic): Promise<void> {
  const db = await getDB();
  await db.put('topics', topic);
}

export async function deleteTopic(topicId: string): Promise<void> {
  const db = await getDB();
  const tx = db.transaction(['topics', 'reviews', 'buildings'], 'readwrite');
  await tx.objectStore('topics').delete(topicId);

  const reviews = await tx.objectStore('reviews').index('topicId').getAllKeys(topicId);
  for (const key of reviews) {
    await tx.objectStore('reviews').delete(key);
  }

  const buildings = await tx.objectStore('buildings').index('topicId').getAllKeys(topicId);
  for (const key of buildings) {
    await tx.objectStore('buildings').delete(key);
  }

  await tx.done;
}

// --- Reviews ---

export async function getReviewsByTopicId(topicId: string): Promise<Review[]> {
  const db = await getDB();
  return db.getAllFromIndex('reviews', 'topicId', topicId);
}

export async function getTodayReviews(): Promise<Review[]> {
  const db = await getDB();
  const today = todayStr();
  const all = await db.getAll('reviews');
  return all.filter((r: Review) => r.dueDate <= today && r.status === 'pending');
}

export async function completeReview(reviewId: string): Promise<void> {
  const db = await getDB();
  const review = await db.get('reviews', reviewId);
  if (!review) return;

  review.status = 'completed';
  review.completedAt = new Date().toISOString();
  await db.put('reviews', review);

  // Evolve building
  const buildings = await db.getAllFromIndex('buildings', 'topicId', review.topicId);
  if (buildings.length > 0) {
    const building = buildings[0] as Building;
    building.evolutionStage = Math.min(4, building.evolutionStage + 1);
    building.isFaded = false;
    building.lastReviewDate = todayStr();
    await db.put('buildings', building);
  }

  // Check if all reviews completed -> archive topic
  const allReviews = await db.getAllFromIndex('reviews', 'topicId', review.topicId);
  const allDone = allReviews.every((r: Review) => r.status === 'completed');
  if (allDone) {
    const topic = await db.get('topics', review.topicId);
    if (topic) {
      topic.status = 'archived';
      await db.put('topics', topic);
    }
  }
}

export async function skipReview(reviewId: string): Promise<void> {
  const db = await getDB();
  const review = await db.get('reviews', reviewId);
  if (!review) return;

  review.status = 'skipped';
  review.completedAt = new Date().toISOString();
  await db.put('reviews', review);

  // Devolve building
  const buildings = await db.getAllFromIndex('buildings', 'topicId', review.topicId);
  if (buildings.length > 0) {
    const building = buildings[0] as Building;
    building.evolutionStage = Math.max(0, building.evolutionStage - 1);
    building.isFaded = true;
    building.lastReviewDate = todayStr();
    await db.put('buildings', building);
  }

  // Reschedule: set due date to tomorrow so it reappears
  const newReview: Review = {
    id: generateId(),
    topicId: review.topicId,
    reviewDay: review.reviewDay,
    dueDate: addDays(todayStr(), 1),
    status: 'pending',
    completedAt: null,
    createdAt: todayStr(),
  };
  await db.put('reviews', newReview);
}

// --- Today Tasks (combined view) ---

export async function getTodayTasks(): Promise<TodayTask[]> {
  const db = await getDB();
  const today = todayStr();
  const tasks: TodayTask[] = [];

  // Get pending reviews due today or earlier
  const reviews = await getTodayReviews();
  for (const review of reviews) {
    const topic = await db.get('topics', review.topicId);
    if (!topic || topic.status === 'archived') continue;

    const buildings = await db.getAllFromIndex('buildings', 'topicId', review.topicId);
    const building = (buildings[0] as Building) || null;

    tasks.push({
      id: review.id,
      topicId: review.topicId,
      topicTitle: topic.title,
      topicDescription: topic.description,
      buildingType: topic.buildingType,
      reviewDay: review.reviewDay,
      dueDate: review.dueDate,
      reviewId: review.id,
      evolutionStage: building?.evolutionStage ?? 0,
      isFaded: building?.isFaded ?? false,
    });
  }

  // Get topics created today that have no completed reviews yet (first study)
  const allTopics = await db.getAll('topics');
  const todayTopics = allTopics.filter((t: Topic) => t.createdAt === today && t.status === 'active');
  for (const topic of todayTopics) {
    const alreadyInTasks = tasks.some((t) => t.topicId === topic.id);
    if (alreadyInTasks) continue;

    const reviews = await db.getAllFromIndex('reviews', 'topicId', topic.id);
    const hasCompleted = reviews.some((r: Review) => r.status === 'completed');
    if (hasCompleted) continue;

    const buildings = await db.getAllFromIndex('buildings', 'topicId', topic.id);
    const building = (buildings[0] as Building) || null;

    tasks.push({
      id: `today-${topic.id}`,
      topicId: topic.id,
      topicTitle: topic.title,
      topicDescription: topic.description,
      buildingType: topic.buildingType,
      reviewDay: null,
      dueDate: today,
      reviewId: null,
      evolutionStage: building?.evolutionStage ?? 0,
      isFaded: building?.isFaded ?? false,
    });
  }

  return tasks;
}

// --- Buildings ---

export async function getAllBuildings(): Promise<Building[]> {
  const db = await getDB();
  return db.getAll('buildings');
}

export async function getBuildingByTopicId(topicId: string): Promise<Building | undefined> {
  const db = await getDB();
  const buildings = await db.getAllFromIndex('buildings', 'topicId', topicId);
  return buildings[0] as Building | undefined;
}

// --- Stale Check ---

export async function checkStaleBuildings(): Promise<void> {
  const db = await getDB();
  const today = todayStr();
  const buildings = await db.getAll('buildings');

  for (const building of buildings) {
    if (!building.lastReviewDate) continue;
    const daysSinceReview = Math.floor(
      (new Date(today).getTime() - new Date(building.lastReviewDate).getTime()) / (1000 * 60 * 60 * 24)
    );
    if (daysSinceReview >= 3 && !building.isFaded) {
      building.isFaded = true;
      await db.put('buildings', building);

      // Add a review task for today
      const topic = await db.get('topics', building.topicId);
      if (topic && topic.status === 'active') {
        const review: Review = {
          id: generateId(),
          topicId: building.topicId,
          reviewDay: 1,
          dueDate: today,
          status: 'pending',
          completedAt: null,
          createdAt: today,
        };
        await db.put('reviews', review);
      }
    }
  }
}

// --- Settings ---

const DEFAULT_SETTINGS: AppSettings = {
  id: 'app-settings',
  timerMinutes: 25,
  timerSound: 'bird',
  soundEnabled: true,
};

export async function getSettings(): Promise<AppSettings> {
  const db = await getDB();
  const settings = await db.get('settings', 'app-settings');
  return settings || DEFAULT_SETTINGS;
}

export async function updateSettings(settings: Partial<AppSettings>): Promise<AppSettings> {
  const db = await getDB();
  const current = await getSettings();
  const updated = { ...current, ...settings };
  await db.put('settings', updated);
  return updated;
}
