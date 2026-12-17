interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const store = new Map<string, RateLimitEntry>();
const PRUNE_THRESHOLD = 100;

function pruneExpired(now: number): void {
  store.forEach((entry, key) => {
    if (now > entry.resetAt) {
      store.delete(key);
    }
  });
}

export function rateLimit(ip: string, limit = 5, windowMs = 60_000): boolean {
  const now = Date.now();

  if (store.size >= PRUNE_THRESHOLD) {
    pruneExpired(now);
  }

  const entry = store.get(ip);

  if (!entry || now > entry.resetAt) {
    store.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (entry.count >= limit) {
    return false;
  }

  entry.count += 1;
  return true;
}
