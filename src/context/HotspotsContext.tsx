// Single source of truth for hotspot data, with an offline snapshot
// feature designed to be testable WITHOUT actually going offline (Expo Go
// itself loses its connection to the dev server the moment you disable
// internet, making a true "airplane mode" test unreliable).

// Instead: if an offline snapshot exists, it's shown IMMEDIATELY on app
// start (clearly labeled as the offline version) while a fresh online
// fetch happens in the background. If the fetch succeeds, the list is
// quietly swapped for the fresh data and the "offline" label disappears.
// If it fails, the offline version just stays on screen. This is visible
// and demonstrable every time the app starts with a snapshot present,
// no need to actually kill the connection.

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { fetchFoodSpots } from "../api/overpass";
import { Hotspot } from "../types";

const OFFLINE_CACHE_KEY = "@foodspots/offline_cache";
const OFFLINE_CACHE_TIMESTAMP_KEY = "@foodspots/offline_cache_timestamp";

interface HotspotsContextValue {
  hotspots: Hotspot[];
  loading: boolean;

  error: boolean;
  /** True only if there's nothing to show at all: the online fetch failed
   *  AND there was no offline snapshot to fall back to. */

  isUsingOfflineData: boolean;
  /** True while the hotspots on screen are the offline snapshot rather
   *  than freshly fetched data, drives the "offline version" banner. */

  isOfflineAvailable: boolean;
  /** Whether an offline snapshot currently exists in storage. */

  offlineCachedAt: string | null;
  /** Timestamp of when the offline snapshot was last saved, or null. */

  refresh: () => Promise<void>;
  /** Refetches without a full-screen loading state, for pull-to-refresh. */

  reload: () => void;
  /** Refetches WITH a full-screen loading state, for retrying after an error. */

  makeOfflineAvailable: () => Promise<void>;
  /** Snapshots the CURRENT hotspot list into AsyncStorage. */

  clearOfflineCache: () => Promise<void>;
  /** Deletes the offline snapshot. */
}

const HotspotsContext = createContext<HotspotsContextValue>({
  hotspots: [],
  loading: true,
  error: false,
  isUsingOfflineData: false,
  isOfflineAvailable: false,
  offlineCachedAt: null,
  refresh: async () => {},
  reload: () => {},
  makeOfflineAvailable: async () => {},
  clearOfflineCache: async () => {},
});

export function HotspotsProvider({ children }: { children: ReactNode }) {
  const [hotspots, setHotspots] = useState<Hotspot[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isUsingOfflineData, setIsUsingOfflineData] = useState(false);
  const [isOfflineAvailable, setIsOfflineAvailable] = useState(false);
  const [offlineCachedAt, setOfflineCachedAt] = useState<string | null>(null);

  const readCache = useCallback(async (): Promise<Hotspot[] | null> => {
    try {
      const raw = await AsyncStorage.getItem(OFFLINE_CACHE_KEY);
      return raw ? (JSON.parse(raw) as Hotspot[]) : null;
    } catch (e) {
      console.warn("Failed to read offline cache", e);
      return null;
    }
  }, []);

  // A normal online-fetch attempt, falling back to the cache only if the
  // fetch itself fails. Used by pull-to-refresh and the error retry button,
  // NOT by the initial app-start load, which has its own stale-while-
  // revalidate flow below.
  const fetchOnce = useCallback(async () => {
    try {
      setError(false);
      const spots = await fetchFoodSpots();
      setHotspots(spots);
      setIsUsingOfflineData(false);
    } catch (e) {
      const cached = await readCache();
      if (cached) {
        setHotspots(cached);
        setIsUsingOfflineData(true);
        setError(false);
        return;
      }
      setError(true);
    }
  }, [readCache]);

  // Initial load: show the offline snapshot immediately if one exists,
  // then fetch fresh data in the background and swap it in silently on success.
  useEffect(() => {
    (async () => {
      const timestamp = await AsyncStorage.getItem(OFFLINE_CACHE_TIMESTAMP_KEY);
      setOfflineCachedAt(timestamp);
      setIsOfflineAvailable(timestamp !== null);

      const cached = await readCache();
      if (cached) {
        setHotspots(cached);
        setIsUsingOfflineData(true);
        setLoading(false); // app is usable right away with the offline version
      }

      try {
        const spots = await fetchFoodSpots();
        setHotspots(spots);
        setIsUsingOfflineData(false);
        setError(false);
      } catch (e) {
        // Fresh fetch failed, if we already showed the cached version,
        // just silently keep it. Only show the error screen if we had
        // NOTHING to show at all.
        if (!cached) {
          setError(true);
        }
      } finally {
        setLoading(false);
      }
    })();
  }, [readCache]);

  const refresh = useCallback(async () => {
    await fetchOnce();
  }, [fetchOnce]);

  const reload = useCallback(() => {
    setLoading(true);
    fetchOnce().finally(() => setLoading(false));
  }, [fetchOnce]);

  const makeOfflineAvailable = useCallback(async () => {
    const timestamp = new Date().toISOString();
    await AsyncStorage.setItem(OFFLINE_CACHE_KEY, JSON.stringify(hotspots));
    await AsyncStorage.setItem(OFFLINE_CACHE_TIMESTAMP_KEY, timestamp);
    setOfflineCachedAt(timestamp);
    setIsOfflineAvailable(true);
  }, [hotspots]);

  const clearOfflineCache = useCallback(async () => {
    await AsyncStorage.multiRemove([
      OFFLINE_CACHE_KEY,
      OFFLINE_CACHE_TIMESTAMP_KEY,
    ]);
    setOfflineCachedAt(null);
    setIsOfflineAvailable(false);
  }, []);

  return (
    <HotspotsContext.Provider
      value={{
        hotspots,
        loading,
        error,
        isUsingOfflineData,
        isOfflineAvailable,
        offlineCachedAt,
        refresh,
        reload,
        makeOfflineAvailable,
        clearOfflineCache,
      }}
    >
      {children}
    </HotspotsContext.Provider>
  );
}

export function useHotspots(): HotspotsContextValue {
  return useContext(HotspotsContext);
}
