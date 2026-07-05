import AsyncStorage from "@react-native-async-storage/async-storage";
import { LocalHotspotData } from "../types";

const STORAGE_KEY = "@foodspots/local_data";

type AllLocalData = Record<string, LocalHotspotData>;

const DEFAULT_DATA: LocalHotspotData = {
  favorite: false,
  note: "",
  liked: false,
};

async function getAll(): Promise<AllLocalData> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AllLocalData) : {};
  } catch (e) {
    console.warn("Failed to read local data", e);
    return {};
  }
}

async function saveAll(allData: AllLocalData): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(allData));
  } catch (e) {
    console.warn("Failed to save local data", e);
  }
}

export async function getLocalData(
  hotspotId: string,
): Promise<LocalHotspotData> {
  const all = await getAll();
  return all[hotspotId] || DEFAULT_DATA;
}

export async function setLocalData(
  hotspotId: string,
  partialData: Partial<LocalHotspotData>,
): Promise<LocalHotspotData> {
  const all = await getAll();
  all[hotspotId] = { ...(all[hotspotId] || DEFAULT_DATA), ...partialData };
  await saveAll(all);
  return all[hotspotId];
}

export async function deleteLocalData(hotspotId: string): Promise<void> {
  const all = await getAll();
  delete all[hotspotId];
  await saveAll(all);
}

export async function getAllLocalData(): Promise<AllLocalData> {
  return getAll();
}
