// Call only after checking the query error: an unavailable DB is not an idle cron.
export function noActiveData(rows: readonly unknown[] | null) {
  return rows !== null && rows.length === 0;
}
