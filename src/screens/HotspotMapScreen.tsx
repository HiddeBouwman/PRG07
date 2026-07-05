// src/screens/HotspotMapScreen.tsx
import React, { useEffect, useRef, useState, useMemo } from "react";
import { View, StyleSheet, Text } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import {
  getLocalData,
  setLocalData,
  getAllLocalData,
} from "../storage/localData";
import { useUserLocation } from "../hooks/useUserLocation";
import { useLanguage } from "../context/LanguageContext";
import { usePersistedState } from "../hooks/usePersistedState";
import { useTypeFilter } from "../context/TypeFilterContext";
import { useHotspots } from "../context/HotspotsContext";
import { useLayout } from "../context/LayoutContext";
import { TYPE_COLORS } from "../utils/markerColors";
import { Ionicons } from "@expo/vector-icons";
import MyLocationButton from "../components/map/MyLocationButton";
import MapSearchBar from "../components/map/MapSearchBar";
import HotspotDetailPanel from "../components/map/HotspotDetailPanel";
import FoodTypeFilter from "../components/shared/FoodTypeFilter";
import {
  Hotspot,
  LocalHotspotData,
  RootTabParamList,
  FoodType,
} from "../types";

type Props = BottomTabScreenProps<RootTabParamList, "MapTab">;

const ALL_FOOD_TYPES: FoodType[] = ["restaurant", "cafe", "fast_food", "bar"];

// Default region shown when no hotspot is selected yet (falls back to this
// until we know the user's real location).
// I basically doxxed myself with this one, it's actually over.
const FALLBACK_REGION = {
  latitude: 52.1288,
  longitude: 4.6605,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

// Above this width (tablet/web-in-browser) controls get roomier and the
// search bar no longer needs to stretch edge-to-edge.
const WIDE_SCREEN_BREAKPOINT = 600;

export default function HotspotMapScreen({ route, navigation }: Props) {
  const hotspot = route.params?.hotspot;
  const {
    location: userLocation,
    permissionDenied,
    permissionGranted,
  } = useUserLocation();
  const { t } = useLanguage();
  const { hotspots } = useHotspots();
  const { windowWidth } = useLayout();
  const insets = useSafeAreaInsets();
  const [local, setLocal] = useState<LocalHotspotData>({
    favorite: false,
    note: "",
    liked: false,
  });
  const [allLocalData, setAllLocalData] = useState<
    Record<string, LocalHotspotData>
  >({});
  const [nameQuery, setNameQuery] = usePersistedState(
    "@foodspots/map_search",
    "",
  );
  const { selectedTypes, setSelectedTypes } = useTypeFilter();
  // Shared with the List screen, selecting a type here also updates it there.

  const mapRef = useRef<MapView | null>(null);

  const hasAutoCenteredRef = useRef(false);
  // Tracks whether we've already handled the initial camera placement, so
  // clearing a selection later never yanks the camera automatically.

  const isWide = windowWidth >= WIDE_SCREEN_BREAKPOINT;
  const controlSize = isWide ? 52 : 44;
  const controlSpacing = isWide ? 20 : 12;

  // Load favorites for ALL hotspots (needed to color every marker), and
  // keep it fresh whenever this tab regains focus.
  useEffect(() => {
    (async () => setAllLocalData(await getAllLocalData()))();
    const unsubscribe = navigation.addListener("focus", async () => {
      setAllLocalData(await getAllLocalData());
    });
    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    if (!hotspot) {
      setLocal({ favorite: false, note: "", liked: false });
      return;
    }
    (async () => {
      setLocal(await getLocalData(hotspot.id));
    })();
  }, [hotspot?.id]);

  // Runs whenever the selected hotspot changes. Two different behaviors:
  // 1. Navigated here from the LIST (forceZoom=true): zoom in to ~250m
  //    visible area,
  // 2. Selected by tapping a marker while already on the map: only pan to
  //    it, keeping whatever zoom level is currently on screen (read fresh
  //    via getCamera() so it can't drift), jumping to a fixed zoom every
  //    time you explore nearby markers felt awful, so that stays as-is.
  useEffect(() => {
    if (hotspot && mapRef.current) {
      hasAutoCenteredRef.current = true;
      const forceZoom = route.params?.forceZoom;

      if (forceZoom) {
        // ~250m visible area.
        mapRef.current.animateToRegion(
          {
            latitude: hotspot.latitude,
            longitude: hotspot.longitude,
            latitudeDelta: 0.0025,
            longitudeDelta: 0.0025,
          },
          450, // doesn't work
        );
      } else {
        (async () => {
          const camera = await mapRef.current!.getCamera();
          mapRef.current!.animateCamera(
            {
              center: {
                latitude: hotspot.latitude,
                longitude: hotspot.longitude,
              },
              zoom: camera.zoom ?? 16,
            },
            { duration: 400 },
          );
        })();
      }
    }
  }, [hotspot?.id]);

  // Only auto-center on the user once, the very first time the map opens
  // with no hotspot selected yet.
  useEffect(() => {
    if (
      !hotspot &&
      userLocation &&
      mapRef.current &&
      !hasAutoCenteredRef.current
    ) {
      hasAutoCenteredRef.current = true;
      mapRef.current.animateToRegion(
        {
          latitude: userLocation.latitude,
          longitude: userLocation.longitude,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        },
        500,
      );
    }
  }, [hotspot, userLocation]);

  // All hotspots are visible by default. Type filter narrows instantly,
  // name search only narrows once submitted (nameQuery is the committed value).
  const visibleHotspots = useMemo(() => {
    let result = hotspots;
    if (selectedTypes.length > 0) {
      result = result.filter((h) => selectedTypes.includes(h.type));
    }
    if (nameQuery) {
      const q = nameQuery.toLowerCase();
      result = result.filter((h) => h.name.toLowerCase().includes(q));
    }
    return result;
  }, [hotspots, selectedTypes, nameQuery]);

  // Always include the currently selected hotspot's marker too, even if a
  // filter would otherwise hide it.
  const markersToShow = useMemo(() => {
    if (!hotspot) return visibleHotspots;
    if (visibleHotspots.some((h) => h.id === hotspot.id))
      return visibleHotspots;
    return [...visibleHotspots, hotspot];
  }, [visibleHotspots, hotspot]);

  const filterVersion = `${[...selectedTypes].sort().join(",")}|${nameQuery}`;

  // Fit the camera to show every match whenever a name search is submitted.
  useEffect(() => {
    if (nameQuery && visibleHotspots.length > 0 && mapRef.current) {
      mapRef.current.fitToCoordinates(
        visibleHotspots.map((h) => ({
          latitude: h.latitude,
          longitude: h.longitude,
        })),
        {
          edgePadding: { top: 140, right: 60, bottom: 60, left: 60 },
          animated: true,
        },
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nameQuery]);

  const toggleFavorite = async () => {
    if (!hotspot) return;
    const updated = await setLocalData(hotspot.id, {
      favorite: !local.favorite,
    });
    setLocal(updated);
    setAllLocalData((prev) => ({ ...prev, [hotspot.id]: updated }));
  };

  const saveNote = async (text: string) => {
    if (!hotspot) return;
    setLocal((prev) => ({ ...prev, note: text }));
    await setLocalData(hotspot.id, { note: text });
  };

  const clearSelection = () => {
    navigation.setParams({ hotspot: undefined, forceZoom: false });
  };

  const goToMyLocation = () => {
    if (userLocation && mapRef.current) {
      mapRef.current.animateToRegion(
        {
          latitude: userLocation.latitude,
          longitude: userLocation.longitude,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        },
        500,
      );
    }
  };

  const selectMarker = (h: Hotspot) => {
    // navigation.setParams merges rather than replaces, so forceZoom must
    // be explicitly reset here, otherwise a previous list-navigation's
    // forceZoom:true would "leak" into this marker tap and force a zoom
    // change here too.
    navigation.setParams({ hotspot: h, forceZoom: false });
  };

  return (
    <View style={styles.container}>
      {/* NOTE: clustering (react-native-map-clustering) was tried here but
          caused markers to randomly disappear and, eventually, native
          crashes with no JS log on iOS. Reverted to plain individual
          markers, which is the version that was actually sort of reliable. */}
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={FALLBACK_REGION}
        showsUserLocation={permissionGranted}
        showsCompass
      >
        {markersToShow.map((h) => {
          const isFavorite = Boolean(allLocalData[h.id]?.favorite);
          const isSelected = hotspot?.id === h.id;

          if (!isFavorite && !isSelected) {
            return (
              <Marker
                key={`${h.id}::${filterVersion}`}
                identifier={h.id}
                coordinate={{ latitude: h.latitude, longitude: h.longitude }}
                pinColor={TYPE_COLORS[h.type]}
                onPress={() => selectMarker(h)}
              />
            );
          }

          // Favorite and/or currently-selected hotspots get a custom
          // circular marker instead, so they visually stand out:
          // 1. selected: noticeably bigger with a thick white ring, so you
          //    can immediately spot which hotspot you navigated to among
          //    nearby markers, without guessing. This was done because the
          //    default markers were really buggy when selected.
          // 2. favorite: shows the heart icon (as before).
          return (
            <Marker
              key={`${h.id}::${filterVersion}::${isFavorite}::${isSelected}`}
              identifier={h.id}
              coordinate={{ latitude: h.latitude, longitude: h.longitude }}
              anchor={{ x: 0.5, y: 0.5 }}
              onPress={() => selectMarker(h)}
            >
              <View style={styles.markerTouchArea}>
                <View
                  style={[
                    isFavorite ? styles.favoriteMarker : styles.markerDot,
                    { backgroundColor: TYPE_COLORS[h.type] },
                    isSelected && styles.selectedMarker,
                  ]}
                >
                  {isFavorite && (
                    <Ionicons
                      name="heart"
                      size={isSelected ? 18 : 16}
                      color="#fff"
                    />
                  )}
                </View>
              </View>
            </Marker>
          );
        })}
      </MapView>
      <View
        style={[
          styles.topControls,
          {
            top: insets.top + 8,
            left: insets.left + controlSpacing,
            right: isWide ? undefined : insets.right + controlSpacing,
            width: isWide ? 340 : undefined,
          },
        ]}
      >
        <MapSearchBar
          onSearch={setNameQuery}
          compact={isWide}
          initialValue={nameQuery}
        />
        <View style={styles.filterWrap}>
          <FoodTypeFilter
            allTypes={ALL_FOOD_TYPES}
            selectedTypes={selectedTypes}
            onChange={setSelectedTypes}
            fullWidth
          />
        </View>
      </View>

      <MyLocationButton
        onPress={goToMyLocation}
        bottomOffset={insets.bottom + controlSpacing}
        rightOffset={insets.right + controlSpacing}
        size={controlSize}
      />

      {permissionDenied && (
        <View
          style={[
            styles.locationErrorBanner,
            {
              top: insets.top + 100,
              left: insets.left + controlSpacing,
              right: insets.right + controlSpacing,
            },
          ]}
        >
          <Text style={styles.locationErrorText}>{t.map.locationError}</Text>
        </View>
      )}

      {hotspot && (
        <HotspotDetailPanel
          hotspot={hotspot}
          favorite={local.favorite}
          note={local.note}
          userLocation={userLocation}
          onToggleFavorite={toggleFavorite}
          onNoteChange={saveNote}
          onClose={clearSelection}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  topControls: { position: "absolute" },
  filterWrap: { marginTop: 8 },
  locationErrorBanner: {
    position: "absolute",
    backgroundColor: "#fdecea",
    borderRadius: 8,
    padding: 8,
  },
  locationErrorText: { color: "#c0392b", fontSize: 12, textAlign: "center" },
  markerTouchArea: {
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
  },
  markerDot: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 3,
  },
  favoriteMarker: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 3,
  },
  // Overrides size/border on top of markerDot or favoriteMarker when this
  // hotspot is the one currently selected, noticeably bigger with a
  // thicker white ring, so it stands out among nearby markers.
  selectedMarker: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 3,
    shadowOpacity: 0.45,
    shadowRadius: 4,
    elevation: 6,
  },
});
