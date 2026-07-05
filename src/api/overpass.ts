// src/api/overpass.ts
import { Hotspot, FoodType } from "../types";

const OVERPASS_URL = "https://overpass-api.de/api/interpreter";

// [south, west, north, east] | central Alphen aan den Rijn
const DEFAULT_BBOX: [number, number, number, number] = [
  52.115, 4.63, 52.155, 4.71,
];

interface OverpassElement {
  id: number;
  lat: number;
  lon: number;
  tags?: Record<string, string>;
}

interface OverpassResponse {
  elements: OverpassElement[];
}

export async function fetchFoodSpots(
  bbox: [number, number, number, number] = DEFAULT_BBOX,
): Promise<Hotspot[]> {
  const [south, west, north, east] = bbox;
  const query = `
    [out:json][timeout:25];
    node["amenity"~"restaurant|cafe|fast_food|bar"](${south},${west},${north},${east});
    out;
  `;

  const response = await fetch(OVERPASS_URL, {
    method: "POST",
    body: query,
  });

  if (!response.ok) {
    throw new Error(`Overpass API error: ${response.status}`);
  }

  const data: OverpassResponse = await response.json();
  return transformToHotspots(data.elements);
}

function transformToHotspots(elements: OverpassElement[]): Hotspot[] {
  return elements
    .filter((el): el is OverpassElement & { tags: Record<string, string> } =>
      Boolean(el.tags && el.tags.name),
    )
    .map((el) => ({
      id: String(el.id),
      name: el.tags.name,
      type: el.tags.amenity as FoodType,
      cuisine: el.tags.cuisine || null,
      latitude: el.lat,
      longitude: el.lon,
      address:
        [el.tags["addr:street"], el.tags["addr:housenumber"]]
          .filter(Boolean)
          .join(" ") || null,
      postcode: el.tags["addr:postcode"] || null,
      city: el.tags["addr:city"] || null,
      phone: el.tags.phone || el.tags["contact:phone"] || null,
      website: el.tags.website || el.tags["brand:website"] || null,
      openingHours: el.tags.opening_hours || null,
    }));
}
