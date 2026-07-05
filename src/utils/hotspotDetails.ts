import { Hotspot } from "../types";
import { Translations } from "../i18n/types";

/** Combines street/number with postcode/city into one readable line.
 *  Falls back to a clear "not available" message if nothing is known. */
export function formatFullAddress(hotspot: Hotspot, t: Translations): string {
  const cityLine = [hotspot.postcode, hotspot.city].filter(Boolean).join(" ");
  const parts = [hotspot.address, cityLine].filter(Boolean);
  return parts.length > 0 ? parts.join(", ") : t.detail.addressUnavailable;
}

export function formatPhone(hotspot: Hotspot, t: Translations): string {
  return hotspot.phone ?? t.detail.phoneUnavailable;
}

export function formatWebsite(hotspot: Hotspot, t: Translations): string {
  return hotspot.website ?? t.detail.websiteUnavailable;
}

export function formatCuisine(hotspot: Hotspot, t: Translations): string {
  return hotspot.cuisine ?? t.detail.cuisineUnknown;
}

export function formatType(type: Hotspot["type"], t: Translations): string {
  const labels: Record<Hotspot["type"], string> = {
    restaurant: t.filter.types.restaurant,
    cafe: t.filter.types.cafe,
    fast_food: t.filter.types.fast_food,
    bar: t.filter.types.bar,
  };
  return labels[type] ?? type;
}
