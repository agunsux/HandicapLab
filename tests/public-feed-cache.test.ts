import { describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { GET } from '@/app/api/results/route';
import { singleFlightTtlCache, PRIVATE } from '@/lib/singleFlightTtlCache';
const { limit } = vi.hoisted(() => ({ limit: vi.fn() }));
vi.mock('@/lib/supabase.server', () => {
  const query = { select: () => query, eq: () => query, order: () => query, limit };
  return { supabase: { from: () => query } };
});
describe('results origin', () => {
  it('keeps failures private, retries and shares only public data', async () => {
    const url = 'http://localhost/api/results';
    limit.mockResolvedValueOnce({ error: new Error('unavailable') }).mockResolvedValue({ data: [] });
    expect((await GET(new NextRequest(url))).headers.get('Cache-Control')).toBe(PRIVATE);
    const [anon, auth] = await Promise.all([GET(new NextRequest(url)), GET(new NextRequest(url, { headers: { Cookie: 'session=test' } }))]);
    expect(anon.headers.get('Cache-Control')).toBe('public, s-maxage=180, stale-while-revalidate=900');
    expect(auth.headers.get('Cache-Control')).toBe(PRIVATE);
    expect(limit).toHaveBeenCalledTimes(2);
  });
  it('reloads after expiry', async () => {
    vi.useFakeTimers();
    try {
      const fn = vi.fn(async () => 42), load = singleFlightTtlCache(fn, 10);
      await load(); await load(); vi.advanceTimersByTime(11); await load();
      expect(fn).toHaveBeenCalledTimes(2);
    } finally { vi.useRealTimers(); }
  });
});
