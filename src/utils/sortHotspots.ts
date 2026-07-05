import { Hotspot, LocalHotspotData, SortKey } from "../types";
import { distanceInMeters } from "./distance";

interface SortContext {
  selectedKeys: SortKey[];
  localData: Record<string, LocalHotspotData>;
  userLocation: { latitude: number; longitude: number } | null;
}

// Fixed priority order, selection only toggles a criterion on/off, it
// never changes where it sits in the comparison chain.
const PRIORITY_ORDER: SortKey[] = ["favorites", "distance", "alphabetical"];

export function sortHotspots(hotspots: Hotspot[], ctx: SortContext): Hotspot[] {
  const activeKeys = PRIORITY_ORDER.filter((key) =>
    ctx.selectedKeys.includes(key),
  );

  if (activeKeys.length === 0) return hotspots;

  const distanceCache = new Map<string, number>();
  const getDistance = (h: Hotspot): number => {
    if (!ctx.userLocation) return Number.POSITIVE_INFINITY;
    let d = distanceCache.get(h.id);
    if (d === undefined) {
      d = distanceInMeters(
        ctx.userLocation.latitude,
        ctx.userLocation.longitude,
        h.latitude,
        h.longitude,
      );
      distanceCache.set(h.id, d);
    }
    return d;
  };

  return [...hotspots].sort((a, b) => {
    for (const key of activeKeys) {
      let result = 0;

      if (key === "favorites") {
        const aFav = ctx.localData[a.id]?.favorite ? 1 : 0;
        const bFav = ctx.localData[b.id]?.favorite ? 1 : 0;
        result = bFav - aFav; // favorites (1) come before non-favorites (0)
      } else if (key === "distance") {
        if (ctx.userLocation) {
          result = getDistance(a) - getDistance(b);
        }
      } else if (key === "alphabetical") {
        result = a.name.localeCompare(b.name);
      }

      if (result !== 0) return result;
      // else: tie on this criterion, fall through to the next one
    }
    return 0;
  });
}
