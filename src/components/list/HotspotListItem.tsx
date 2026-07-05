import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Hotspot, LayoutMode } from "../../types";
import { formatDistance } from "../../utils/distance";
import { formatType } from "../../utils/hotspotDetails";
import { useLanguage } from "../../context/LanguageContext";

interface Props {
  hotspot: Hotspot;
  layoutMode: LayoutMode;
  favorite?: boolean;
  /** Distance to the hotspot in meters, or null/undefined to hide it
   *  (when the setting is off or the user's location isn't known yet). */
  distanceMeters?: number | null;
  onPress: () => void;
}

export default function HotspotListItem({
  hotspot,
  layoutMode,
  favorite,
  distanceMeters,
  onPress,
}: Props) {
  const { t } = useLanguage();
  const isGrid = layoutMode === "grid";

  return (
    <TouchableOpacity
      style={[styles.card, isGrid && styles.cardGrid]}
      onPress={onPress}
    >
      <View style={styles.headerRow}>
        <Text style={styles.name} numberOfLines={1}>
          {hotspot.name}
        </Text>
        {favorite && <Text style={styles.favoriteIcon}>★</Text>}
      </View>
      <View style={styles.metaRow}>
        <Text style={styles.type}>{formatType(hotspot.type, t)}</Text>
        {distanceMeters != null && (
          <Text style={styles.distance}>{formatDistance(distanceMeters)}</Text>
        )}
      </View>
      {hotspot.address && !isGrid && (
        <Text style={styles.address} numberOfLines={1}>
          {hotspot.address}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardGrid: {
    flex: 1,
    margin: 6,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a1a",
    flexShrink: 1,
  },
  favoriteIcon: {
    color: "#f5a623",
    fontSize: 16,
    marginLeft: 6,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 2,
  },
  type: {
    fontSize: 13,
    color: "#e2603a",
    fontWeight: "500",
  },
  distance: {
    fontSize: 12,
    color: "#2980b9",
    fontWeight: "500",
  },
  address: {
    fontSize: 12,
    color: "#888",
    marginTop: 4,
  },
});
