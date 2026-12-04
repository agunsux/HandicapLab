// One bounded slot per public, request-independent feed. Never retain failures.
export function singleFlightTtlCache<T>(load: () => Promise<T>, ttl = 180_000) {
  let current: Promise<T> | undefined;
  let expires = 0;
  return () => {
    if (!current || Date.now() >= expires) {
      expires = Infinity;
      current = Promise.resolve().then(load).then(value => {
        expires = Date.now() + ttl;
        return value;
      }, error => {
        current = undefined;
        throw error;
      });
    }
    return current;
  };
}

export const PRIVATE = 'private, no-store, max-age=0';
export function feedHeaders(request?: Request) {
  const privateRead = request && (request.method !== 'GET' || ['authorization', 'cookie', 'x-api-key'].some(h => request.headers.has(h)));
  return { 'Cache-Control': privateRead ? PRIVATE : 'public, s-maxage=180, stale-while-revalidate=900', Vary: 'Authorization, Cookie, X-API-Key' };
}
