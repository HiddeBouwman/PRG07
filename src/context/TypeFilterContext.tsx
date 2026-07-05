// Shares the food-type filter selection between the List and Map screens.
// This context makes them the exact same selection, live, in both
// screens at once (list & map), still persisted across restarts.

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { FoodType } from "../types";

const STORAGE_KEY = "@foodspots/shared_type_filter";

interface TypeFilterContextValue {
  selectedTypes: FoodType[];
  setSelectedTypes: (types: FoodType[]) => void;
  isLoaded: boolean;
}

const TypeFilterContext = createContext<TypeFilterContextValue>({
  selectedTypes: [],
  setSelectedTypes: () => {},
  isLoaded: false,
});

export function TypeFilterProvider({ children }: { children: ReactNode }) {
  const [selectedTypes, setSelectedTypesState] = useState<FoodType[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw !== null) {
          setSelectedTypesState(JSON.parse(raw) as FoodType[]);
        }
      } catch (e) {
        console.warn("Failed to load shared type filter", e);
      } finally {
        setIsLoaded(true);
      }
    })();
  }, []);

  const setSelectedTypes = (types: FoodType[]) => {
    setSelectedTypesState(types);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(types)).catch((e) =>
      console.warn("Failed to persist shared type filter", e),
    );
  };

  return (
    <TypeFilterContext.Provider
      value={{ selectedTypes, setSelectedTypes, isLoaded }}
    >
      {children}
    </TypeFilterContext.Provider>
  );
}

export function useTypeFilter(): TypeFilterContextValue {
  return useContext(TypeFilterContext);
}
