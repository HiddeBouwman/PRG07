import { FoodType } from "../types";
import { lightenColor } from "./color";

// Base marker color per food type.
export const TYPE_COLORS: Record<FoodType, string> = {
  restaurant: "#e2603a",
  fast_food: "#f1c40f",
  cafe: "#4b2e20",
  bar: "#1a2a6c",
};

// How much lighter a favorite's marker is compared to its type's base color.
// This is barely noticeable, but take my word for it.
const FAVORITE_LIGHTEN_AMOUNT = 0.4;

const FAVORITE_TYPE_COLORS: Record<FoodType, string> = Object.fromEntries(
  (Object.keys(TYPE_COLORS) as FoodType[]).map((type) => [
    type,
    lightenColor(TYPE_COLORS[type], FAVORITE_LIGHTEN_AMOUNT),
  ]),
) as Record<FoodType, string>;

/** Returns the marker color for a hotspot: type-based, and a few shades
 *  lighter (same hue) if it's marked as a favorite. */
export function getMarkerColor(type: FoodType, isFavorite: boolean): string {
  return isFavorite ? FAVORITE_TYPE_COLORS[type] : TYPE_COLORS[type];
}
