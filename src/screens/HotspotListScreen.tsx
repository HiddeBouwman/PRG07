import React, { useEffect, useState, useMemo } from "react";
import {
  View,
  FlatList,
  Text,
  ActivityIndicator,
  StyleSheet,
  RefreshControl,
  TouchableOpacity,
} from "react-native";
import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { useHotspots } from "../context/HotspotsContext";
import { getAllLocalData } from "../storage/localData";
import { useLayout } from "../context/LayoutContext";
import { useUserLocation } from "../hooks/useUserLocation";
import { usePersistedState } from "../hooks/usePersistedState";
import { useTypeFilter } from "../context/TypeFilterContext";
import { useLanguage } from "../context/LanguageContext";
import { distanceInMeters } from "../utils/distance";
import { sortHotspots } from "../utils/sortHotspots";
import HotspotListItem from "../components/list/HotspotListItem";
import FoodTypeFilter from "../components/shared/FoodTypeFilter";
import SortFilter from "../components/list/SortFilter";
import SearchBar from "../components/list/SearchBar";
import {
  LocalHotspotData,
  RootTabParamList,
  FoodType,
  SortKey,
} from "../types";

type Props = BottomTabScreenProps<RootTabParamList, "ListTab">;

const ALL_FOOD_TYPES: FoodType[] = ["restaurant", "cafe", "fast_food", "bar"];

export default function HotspotListScreen({ navigation }: Props) {
  const { layoutMode, columns, showDistance } = useLayout();
  const { t } = useLanguage();
  const { location: userLocation } = useUserLocation();
  const {
    hotspots,
    loading,
    error,
    refresh,
    reload,
    isUsingOfflineData,
    offlineCachedAt,
  } = useHotspots();
  const [localData, setLocalData] = useState<Record<string, LocalHotspotData>>(
    {},
  );
  const [refreshing, setRefreshing] = useState(false);
  const [searchText, setSearchText] = usePersistedState(
    "@foodspots/list_search",
    "",
  );
  const { selectedTypes, setSelectedTypes } = useTypeFilter();
  // Shared with the Map screen, selecting a type here also updates it there.

  const [selectedSortKeys, setSelectedSortKeys] = usePersistedState<SortKey[]>(
    // Default sort: distance only. User can toggle favorites/alphabetical on
    // top of it, combined order is always favorites > distance > alphabetical.
    "@foodspots/list_sort",
    ["distance"],
  );

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", async () => {
      setLocalData(await getAllLocalData());
    });
    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    (async () => setLocalData(await getAllLocalData()))();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await refresh();
    setRefreshing(false);
  };

  // Filters apply in order: name search (live) -> type checkboxes -> sort.
  const searchedHotspots = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    if (!query) return hotspots;
    return hotspots.filter((h) => h.name.toLowerCase().includes(query));
  }, [hotspots, searchText]);

  const filteredHotspots = useMemo(() => {
    if (selectedTypes.length === 0) return searchedHotspots;
    return searchedHotspots.filter((h) => selectedTypes.includes(h.type));
  }, [searchedHotspots, selectedTypes]);

  const sortedHotspots = useMemo(
    () =>
      sortHotspots(filteredHotspots, {
        selectedKeys: selectedSortKeys,
        localData,
        userLocation,
      }),
    [filteredHotspots, selectedSortKeys, localData, userLocation],
  );

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#e2603a" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{t.list.loadError}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={reload}>
          <Text style={styles.retryButtonText}>{t.common.retry}</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {isUsingOfflineData && (
        <View style={styles.offlineBanner}>
          <Text style={styles.offlineBannerText}>
            {t.list.offlineBanner.replace(
              "{date}",
              offlineCachedAt ? new Date(offlineCachedAt).toLocaleString() : "",
            )}
          </Text>
        </View>
      )}
      <SearchBar
        value={searchText}
        onChangeText={setSearchText}
        placeholder={t.list.searchPlaceholder}
      />
      <FoodTypeFilter
        allTypes={ALL_FOOD_TYPES}
        selectedTypes={selectedTypes}
        onChange={setSelectedTypes}
      />
      <SortFilter
        selectedKeys={selectedSortKeys}
        onChange={setSelectedSortKeys}
      />
      <FlatList
        key={columns} // FlatList can't change numColumns without remounting
        data={sortedHotspots}
        keyExtractor={(item) => item.id}
        numColumns={columns}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>{t.list.empty}</Text>
        }
        renderItem={({ item }) => (
          <HotspotListItem
            hotspot={item}
            layoutMode={layoutMode}
            favorite={localData[item.id]?.favorite}
            distanceMeters={
              showDistance && userLocation
                ? distanceInMeters(
                    userLocation.latitude,
                    userLocation.longitude,
                    item.latitude,
                    item.longitude,
                  )
                : null
            }
            // Cross-tab navigation: jump to the Map tab and pass the hotspot
            // so it zooms in (~250m) and prefills the detail panel.
            onPress={() =>
              navigation.navigate("MapTab", {
                hotspot: item,
                forceZoom: true, // base requirement 6 requires zoom in.
              })
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  offlineBanner: {
    backgroundColor: "#fdf3e3",
    borderBottomWidth: 1,
    borderBottomColor: "#f0dfba",
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  offlineBannerText: {
    color: "#9a6b1c",
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
  list: { padding: 12 },
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  errorText: {
    color: "#c0392b",
    fontSize: 15,
    textAlign: "center",
    margin: 20,
  },
  emptyText: { color: "#888", textAlign: "center", marginTop: 40 },
  retryButton: {
    backgroundColor: "#e2603a",
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 8,
  },
  retryButtonText: { color: "#fff", fontWeight: "600" },
});
