// Generic hook: behaves like useState, but reads its initial value from
// AsyncStorage on mount and writes every update back to it. Used to keep
// filter/search/sort selections across app restarts.

import { useState, useEffect, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export function usePersistedState<T>(
  key: string,
  defaultValue: T,
): [T, (value: T) => void, boolean] {
  const [value, setValue] = useState<T>(defaultValue);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(key);
        if (raw !== null) {
          setValue(JSON.parse(raw) as T);
        }
      } catch (e) {
        console.warn(`Failed to load persisted state for "${key}"`, e);
      } finally {
        setIsLoaded(true);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const setPersistedValue = useCallback(
    (next: T) => {
      setValue(next);
      AsyncStorage.setItem(key, JSON.stringify(next)).catch((e) =>
        console.warn(`Failed to persist state for "${key}"`, e),
      );
    },
    [key],
  );

  return [value, setPersistedValue, isLoaded];
}
