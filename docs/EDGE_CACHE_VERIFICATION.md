# Public feed cache verification

Vercel rewrites `/api/:path*` to Cloud Run. A Next.js config rule alone is not proof of the delivered policy. `tests/public-feed-cache.test.ts` calls the results origin handler with a mocked data source and inspects its returned response, including failure and authenticated-request headers. Only successful anonymous feed reads should advertise `public, s-maxage=180, stale-while-revalidate=900`; private responses use `private, no-store, max-age=0`. The in-memory cache is per origin process, not global. Personalized predictions and entitlement/rate-limited fixtures are not public feeds.

After deployment is unpaused, compare an anonymous GET to `/api/results` and `/api/public/predictions` on the deployed frontend with the corresponding origin response. Repeat the anonymous GET and inspect the CDN cache status and Age where available. Compare a cookie-bearing request and an unauthorized admin request: neither may return a shared cached response. Use a test session only; do not put tokens in logs. Do not invoke cron or mutations to smoke-test production. Local handler results are not proof of a deployed cache hit.

## December 4, 2026: Windows differential verification

The prior full run retained 28 failed file names, not individual assertion IDs. In paired isolated Windows checkouts of `7116d53` and the feature edits, with loopback-only database settings, the same 64 assertion IDs and first failure lines reproduced after aligning the three sibling SALMO fixture copies and the HandicapLab benchmark ledger. This is a paired reproduction, not a claim that the earlier 64 IDs were recorded. Of those 64, the Gold checksum passed after restoring LF; the other 63 reproduced on main. The two new cache tests passed. All 24 focused ledger, dataset and cache tests passed together after LF restoration. Neither dataset bytes in Git nor expected hashes changed.

| Previously failing suite | Baseline / feature failures before final Gold LF fix |
|---|---:|
| `tests/coverage-forensic.test.ts` | 2 |
| `tests/cron-auth-cryptographic-verification.test.ts` | 1 |
| `tests/data-status-transparency.test.ts` | 2 |
| `tests/decision-engine-v1/shadow-mode.test.ts` | 4 |
| `tests/dribble360-fixture-service.test.ts` | 1 |
| `tests/epic61-real-data-lock.test.ts` | 2 |
| `tests/evidenceCenter.test.ts` | 1 |
| `tests/frontend-read-only-invariants.test.ts` | 3 |
| `tests/frontend-reality-audit.test.ts` | 2 |
| `tests/historical/ui/historical-status.test.ts` | 1 |
| `tests/homepage-intelligence.test.ts` | 4 |
| `tests/model_health_monitor.test.ts` | 3 |
| `tests/pipeline/cron-and-synthetic-odds-p0.test.ts` | 5 |
| `tests/pipeline/daily-orchestrator.test.ts` | 3 |
| `tests/pipeline/dynamic-ou-and-competition-integrity.test.ts` | 1 |
| `tests/production-model-wiring.test.ts` | 1 |
| `tests/production-reconciliation.test.ts` | 2 |
| `tests/real-market-yield/dataset-integrity.test.ts` | 1 |
| `tests/replay-production-adapter.test.ts` | 6 |
| `tests/reproduce-everton-arsenal.test.ts` | 3 |
| `tests/rescue/poisson-rescue-sync.test.ts` | 2 |
| `tests/rescue/poisson-rescue.test.ts` | 1 |
| `tests/rescue/salmo-durable-gcs-read-path.test.ts` | 3 |
| `tests/route-consolidation.test.ts` | 4 |
| `tests/salmo-ah/api-consistency.test.ts` | 1 |
| `tests/salmo-ah/upcoming-normalization.test.ts` | 3 |
| `tests/value-bets-integrity.test.ts` | 2 |

Failure evidence: 54 local timeouts (52 at 5s, two at 15s); five rescue-ledger assertions (the expected local rescue JSONL was absent); two fixture-count assertions; one reconcile status (409 vs 200); one historical status (`DB_QUERY_ERROR` vs `CREDENTIAL_UNAVAILABLE`); one frozen Gold combined checksum. The timeout symptom is reproducible; the specific external dependency was not traced for every timeout. The separate HandicapLab protected-ledger CRLF failure was independently reproduced before normalization.
