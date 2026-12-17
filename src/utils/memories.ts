import type { MemoryCollection, MemoryItem } from '../types/scrapbook';

export const ALL_COLLECTIONS_ID = 'all';

export function filterMemoriesByCollection(
  items: readonly MemoryItem[],
  collectionId: string,
): MemoryItem[] {
  if (collectionId === ALL_COLLECTIONS_ID) {
    return [...items];
  }
  return items.filter((item) => item.collectionId === collectionId);
}

export function getCollectionCounts(
  items: readonly MemoryItem[],
  collections: readonly MemoryCollection[],
): Record<string, number> {
  const counts: Record<string, number> = {
    [ALL_COLLECTIONS_ID]: items.length,
  };
  for (const collection of collections) {
    counts[collection.id] = 0;
  }
  for (const item of items) {
    counts[item.collectionId] = (counts[item.collectionId] ?? 0) + 1;
  }
  return counts;
}

export function stepWrappedIndex(currentIndex: number, delta: number, total: number): number {
  if (total <= 0) {
    return -1;
  }
  return ((currentIndex + delta) % total + total) % total;
}
