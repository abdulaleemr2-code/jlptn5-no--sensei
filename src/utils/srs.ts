import { SrsItemType, SrsReviewItem } from '../types';

export type Sm2Quality = 0 | 3 | 4 | 5;

const DAY_MS = 24 * 60 * 60 * 1000;
const MIN_EASE = 1.3;
const DEFAULT_EASE = 2.5;

export function buildSrsKey(itemType: SrsItemType, itemId: string): string {
  return `${itemType}:${itemId}`;
}

export function createInitialSrsItem(
  itemId: string,
  itemType: SrsItemType,
  now: Date = new Date()
): SrsReviewItem {
  const iso = now.toISOString();
  return {
    itemId,
    itemType,
    ease: DEFAULT_EASE,
    interval: 0,
    repetitions: 0,
    lapses: 0,
    nextReviewAt: iso, // Immediately due for review
    lastReviewedAt: iso,
  };
}

/**
 * Lightweight SM-2 spaced-repetition update.
 * quality: 0 = Again (lapse), 3 = Hard, 4 = Good, 5 = Easy
 */
export function applySm2Review(
  item: SrsReviewItem,
  quality: Sm2Quality,
  now: Date = new Date()
): SrsReviewItem {
  const nowIso = now.toISOString();
  let ease = item.ease || DEFAULT_EASE;
  let interval = item.interval || 0;
  let repetitions = item.repetitions || 0;
  let lapses = item.lapses || 0;

  if (quality < 3) {
    // Lapse: reset repetitions and re-queue for immediate review (10 min cooldown or now)
    repetitions = 0;
    interval = 0;
    lapses += 1;
    ease = Math.max(MIN_EASE, Number((ease - 0.2).toFixed(2)));
    return {
      ...item,
      ease,
      interval,
      repetitions,
      lapses,
      lastReviewedAt: nowIso,
      nextReviewAt: nowIso,
      lastGrade: quality,
    };
  }

  // SM-2 ease adjustment
  const qDiff = 5 - quality;
  ease = Math.max(
    MIN_EASE,
    Number((ease + (0.1 - qDiff * (0.08 + qDiff * 0.02))).toFixed(2))
  );

  if (repetitions === 0) {
    interval = quality === 5 ? 4 : quality === 3 ? 1 : 1;
  } else if (repetitions === 1) {
    interval = quality === 5 ? 8 : quality === 3 ? 4 : 6;
  } else {
    const multiplier = quality === 5 ? ease * 1.3 : quality === 3 ? Math.max(1.2, ease * 0.8) : ease;
    interval = Math.max(1, Math.round(interval * multiplier));
  }

  repetitions += 1;

  return {
    ...item,
    ease,
    interval,
    repetitions,
    lapses,
    lastReviewedAt: nowIso,
    nextReviewAt: new Date(now.getTime() + interval * DAY_MS).toISOString(),
    lastGrade: quality,
  };
}

/**
 * Queues a missed Vocab, Kanji, or Grammar item so it appears in "Due for Review".
 * Existing items are treated as a lapse (reset interval, increment lapses, due now).
 */
export function queueMissedSrsItem(
  queue: Record<string, SrsReviewItem> | undefined,
  itemId: string,
  itemType: SrsItemType,
  now: Date = new Date()
): Record<string, SrsReviewItem> {
  const safeQueue = { ...(queue || {}) };
  const key = buildSrsKey(itemType, itemId);
  const existing = safeQueue[key];

  if (!existing) {
    const created = createInitialSrsItem(itemId, itemType, now);
    created.lapses = 1;
    created.lastGrade = 0;
    safeQueue[key] = created;
  } else {
    safeQueue[key] = applySm2Review(existing, 0, now);
  }

  return safeQueue;
}

/**
 * Returns all SRS items whose nextReviewAt is at or before `now`, oldest due first.
 */
export function getDueSrsItems(
  queue: Record<string, SrsReviewItem> | undefined,
  now: Date = new Date()
): SrsReviewItem[] {
  if (!queue) return [];
  const nowMs = now.getTime();
  return Object.values(queue)
    .filter((item) => {
      const dueMs = new Date(item.nextReviewAt).getTime();
      return Number.isNaN(dueMs) || dueMs <= nowMs;
    })
    .sort((a, b) => new Date(a.nextReviewAt).getTime() - new Date(b.nextReviewAt).getTime());
}

/**
 * Formats the next scheduled interval label for SM-2 review buttons.
 */
export function previewIntervalLabel(item: SrsReviewItem, quality: Sm2Quality): string {
  const next = applySm2Review(item, quality);
  if (next.interval === 0) return 'Now';
  if (next.interval === 1) return '1d';
  if (next.interval < 30) return `${next.interval}d`;
  const months = Math.round(next.interval / 30);
  return `${months}mo`;
}
