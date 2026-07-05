// OSM is short for OpenStreetMap.
export type FoodType = "restaurant" | "cafe" | "fast_food" | "bar";

export interface Hotspot {
  id: string;
  name: string;
  type: FoodType;

  cuisine: string | null;
  /** null if OSM has no cuisine tag for this spot. */

  latitude: number;
  longitude: number;

  address: string | null;
  /** Street + house number, null if neither tag was present. */

  postcode: string | null;
  /** null if OSM has no addr:postcode tag. */

  city: string | null;
  /** null if OSM has no addr:city tag. */

  phone: string | null;
  /** null if OSM has no phone (or contact:phone) tag. */

  website: string | null;
  /** null if OSM has no website (or brand:website) tag. */

  openingHours: string | null;
  /** Raw OSM opening_hours syntax (e.g. "Tu-Su 10:00-20:30"), null if unknown. */
}

export interface LocalHotspotData {
  favorite: boolean;
  note: string;
  liked: boolean;
}

export type LayoutMode = "list" | "grid";

export type SortKey = "favorites" | "distance" | "alphabetical";
/** Sort criteria for the hotspot list. Multiple can be active at once;
 *  when combined they always apply in this fixed priority order:
 *  favorites > distance > alphabetical, regardless of selection order. */

// Bottom tab navigator param list. Selecting a hotspot in the list
// navigates straight to the Map tab, passing the hotspot as a param so
// the map screen can zoom to it and prefill the detail panel.
export type RootTabParamList = {
  ListTab: undefined;
  MapTab: { hotspot?: Hotspot; forceZoom?: boolean } | undefined;
  SettingsTab: undefined;
};
