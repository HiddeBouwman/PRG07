// Web-fallback: react-native-maps doesn't support web, so this shows the
// hotspot info without a real map. The detail panel itself is shared,
// it doesn't depend on the map.

import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { getLocalData, setLocalData } from "../storage/localData";
import { useLanguage } from "../context/LanguageContext";
import HotspotDetailPanel from "../components/map/HotspotDetailPanel";
import { LocalHotspotData, RootTabParamList } from "../types";

type Props = BottomTabScreenProps<RootTabParamList, "MapTab">;

export default function HotspotMapScreen({ route, navigation }: Props) {
  const { t } = useLanguage();
  const hotspot = route.params?.hotspot;
  const [local, setLocal] = useState<LocalHotspotData>({
    favorite: false,
    note: "",
    liked: false,
  });

  useEffect(() => {
    if (!hotspot) return;
    (async () => {
      setLocal(await getLocalData(hotspot.id));
    })();
  }, [hotspot?.id]);

  const toggleFavorite = async () => {
    if (!hotspot) return;
    const updated = await setLocalData(hotspot.id, {
      favorite: !local.favorite,
    });
    setLocal(updated);
  };

  const saveNote = async (text: string) => {
    if (!hotspot) return;
    setLocal((prev) => ({ ...prev, note: text }));
    await setLocalData(hotspot.id, { note: text });
  };

  const clearSelection = () => {
    navigation.setParams({ hotspot: undefined });
  };

  return (
    <View style={styles.container}>
      <View style={styles.mapPlaceholder}>
        <Text style={styles.mapPlaceholderText}>
          {t.detail.mapUnavailableWeb}
        </Text>
      </View>

      {hotspot && (
        <HotspotDetailPanel
          hotspot={hotspot}
          favorite={local.favorite}
          note={local.note}
          userLocation={null}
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
  mapPlaceholder: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  mapPlaceholderText: {
    textAlign: "center",
    color: "#666",
    lineHeight: 20,
  },
});
