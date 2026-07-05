import { Hotspot } from "../types";

// Normalizes "fast food", "Fast_Food", "fast-food" etc. to the same form
// so free-text type input matches the underlying OpenStreetMap amenity value.
// Doesn't work 100% of the time.
function normalize(value: string): string {
  return value.toLowerCase().replace(/[\s_-]+/g, "");
}

export function matchesQuery(
  hotspot: Hotspot,
  query: { name: string; type: string },
): boolean {
  const nameQuery = query.name.trim();
  const typeQuery = query.type.trim();

  if (
    nameQuery &&
    !hotspot.name.toLowerCase().includes(nameQuery.toLowerCase())
  ) {
    return false;
  }

  if (typeQuery && !normalize(hotspot.type).includes(normalize(typeQuery))) {
    return false;
  }

  // At least one field must actually be filled in to count as a match set;
  // callers should avoid calling this with two empty fields.
  return true;
}
