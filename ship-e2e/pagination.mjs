/** Return a one-based page without modifying the input array. */
export function pageItems(items, page, pageSize) {
  if (!Number.isInteger(page) || page < 1 || !Number.isInteger(pageSize) || pageSize < 1) {
    throw new RangeError("page and pageSize must be positive integers");
  }
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}
