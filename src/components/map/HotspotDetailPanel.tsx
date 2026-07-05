// The scrollable info panel shown at the bottom of the map when a hotspot
// is selected: header (name/favorite/close), type & cuisine, address,
// opening hours, phone, website, a local note field for the user,
// and the route button, all in that order.

import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StyleSheet,
  Linking,
} from "react-native";
import { Hotspot } from "../../types";
import {
  formatFullAddress,
  formatPhone,
  formatWebsite,
  formatCuisine,
  formatType,
} from "../../utils/hotspotDetails";
import { UserCoords } from "../../hooks/useUserLocation";
import { useLayout } from "../../context/LayoutContext";
import { useLanguage } from "../../context/LanguageContext";
import { useBiometric } from "../../context/BiometricContext";
import { Ionicons } from "@expo/vector-icons";
import DetailRow from "./DetailRow";
import OpeningHoursDisplay from "./OpeningHoursDisplay";
import MapClearButton from "./MapClearButton";
import RouteButton from "./RouteButton";

interface Props {
  hotspot: Hotspot;
  favorite: boolean;
  note: string;
  userLocation: UserCoords | null;
  onToggleFavorite: () => void;
  onNoteChange: (text: string) => void;
  onClose: () => void;
}

export default function HotspotDetailPanel({
  hotspot,
  favorite,
  note,
  userLocation,
  onToggleFavorite,
  onNoteChange,
  onClose,
}: Props) {
  // De layout settings worden hier toegepast, dit is voor de 4e eis,
  // verwijder deze notitie wanneer opsturen.
  const { density } = useLayout();
  const { t } = useLanguage();
  const { isUnlocked, unlock } = useBiometric();
  const isCompact = density === "compact";

  // Favorites and notes are gated behind a one-time-per-session biometric
  // check. Tapping the star (or the locked note field) triggers it; once
  // unlocked, both stay visible/usable for the rest of the session.
  const handleFavoritePress = async () => {
    if (isUnlocked) {
      onToggleFavorite();
      return;
    }
    await unlock(t.biometric.unlockPrompt);
  };

  const handleNotePress = async () => {
    if (!isUnlocked) {
      await unlock(t.biometric.unlockPrompt);
    }
  };

  return (
    <ScrollView
      style={[styles.panel, isCompact && styles.panelCompact]}
      contentContainerStyle={[
        styles.panelContent,
        isCompact && styles.panelContentCompact,
      ]}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.headerRow}>
        <Text style={[styles.title, isCompact && styles.titleCompact]}>
          {hotspot.name}
        </Text>
        <View style={styles.headerActions}>
          <TouchableOpacity onPress={handleFavoritePress} hitSlop={8}>
            {isUnlocked ? (
              <Text style={styles.star}>{favorite ? "★" : "☆"}</Text>
            ) : (
              <Ionicons name="lock-closed" size={20} color="#999" />
            )}
          </TouchableOpacity>
          <MapClearButton onPress={onClose} inline />
        </View>
      </View>

      <Text style={[styles.type, isCompact && styles.typeCompact]}>
        {formatType(hotspot.type, t)} · {formatCuisine(hotspot, t)}
      </Text>

      <DetailRow icon="location-outline" text={formatFullAddress(hotspot, t)} />
      <OpeningHoursDisplay openingHours={hotspot.openingHours} />
      <DetailRow
        icon="call-outline"
        text={formatPhone(hotspot, t)}
        onPress={
          hotspot.phone
            ? () => Linking.openURL(`tel:${hotspot.phone}`)
            : undefined
        }
      />
      <DetailRow
        icon="globe-outline"
        text={formatWebsite(hotspot, t)}
        onPress={
          hotspot.website ? () => Linking.openURL(hotspot.website!) : undefined
        }
      />

      {isUnlocked ? (
        <TextInput
          style={[styles.noteInput, isCompact && styles.noteInputCompact]}
          placeholder={t.detail.notePlaceholder}
          value={note}
          onChangeText={onNoteChange}
          multiline
        />
      ) : (
        <TouchableOpacity
          style={[
            styles.noteInput,
            styles.noteLocked,
            isCompact && styles.noteInputCompact,
          ]}
          onPress={handleNotePress}
        >
          <Ionicons
            name="lock-closed"
            size={14}
            color="#999"
            style={styles.noteLockedIcon}
          />
          <Text style={styles.noteLockedText}>{t.biometric.tapToUnlock}</Text>
        </TouchableOpacity>
      )}
      <RouteButton destination={{ ...hotspot }} origin={userLocation} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  panel: { maxHeight: 320, backgroundColor: "#fff" },
  panelCompact: { maxHeight: 260 },
  panelContent: { padding: 16 },
  panelContentCompact: { padding: 10 },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerActions: { flexDirection: "row", alignItems: "center", gap: 8 },
  title: { fontSize: 18, fontWeight: "700", flexShrink: 1 },
  titleCompact: { fontSize: 15 },
  star: { fontSize: 24, color: "#f5a623" },
  type: { color: "#e2603a", fontWeight: "500", marginTop: 2, marginBottom: 8 },
  typeCompact: { fontSize: 12, marginBottom: 4 },
  noteInput: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    minHeight: 44,
  },
  noteInputCompact: { marginTop: 6, padding: 6, minHeight: 34 },
  noteLocked: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f7f7f7",
  },
  noteLockedIcon: { marginRight: 6 },
  noteLockedText: { color: "#999", fontSize: 13 },
});
