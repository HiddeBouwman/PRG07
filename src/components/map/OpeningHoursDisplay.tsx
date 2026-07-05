// Shows opening hours as a clean per-day table when the raw OpenStreetMap
// string can be parsed, or falls back to the raw text (with a placeholder
// if there's no data at all) when it can't.

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { formatOpeningHoursRows } from "../../utils/openingHours";
import { useLanguage } from "../../context/LanguageContext";

interface Props {
  openingHours: string | null;
}

export default function OpeningHoursDisplay({ openingHours }: Props) {
  const { t } = useLanguage();

  if (!openingHours) {
    return (
      <View style={styles.headerRow}>
        <Ionicons
          name="time-outline"
          size={16}
          color="#888"
          style={styles.icon}
        />
        <Text style={styles.fallbackText}>
          {t.detail.openingHoursUnavailable}
        </Text>
      </View>
    );
  }

  const rows = formatOpeningHoursRows(openingHours, {
    full: t.days.full,
    abbr: t.days.abbr,
    closedLabel: t.detail.closed,
  });

  // Fallback
  if (!rows) {
    // Couldn't parse this pattern well enough, show the raw string
    // rather than risk displaying a wrong table.
    return (
      <View style={styles.headerRow}>
        <Ionicons
          name="time-outline"
          size={16}
          color="#888"
          style={styles.icon}
        />
        <Text style={styles.fallbackText}>{openingHours}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Ionicons
          name="time-outline"
          size={16}
          color="#888"
          style={styles.icon}
        />
        <Text style={styles.headerText}>{t.detail.openingHoursTitle}</Text>
      </View>
      {rows.map((row) => (
        <View key={row.label} style={styles.row}>
          <Text style={styles.dayLabel}>{row.label}</Text>
          <Text
            style={[
              styles.hoursLabel,
              row.hours === t.detail.closed && styles.closedLabel,
            ]}
          >
            {row.hours}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 6 },
  headerRow: { flexDirection: "row", alignItems: "center", marginBottom: 4 },
  icon: { marginRight: 8 },
  headerText: { fontSize: 13, color: "#888", fontWeight: "600" },
  fallbackText: { fontSize: 13, color: "#444", flexShrink: 1 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 3,
    paddingLeft: 24,
  },
  dayLabel: { fontSize: 13, fontWeight: "600", color: "#1a1a1a" },
  hoursLabel: { fontSize: 13, color: "#1a1a1a" },
  closedLabel: { color: "#aaa" },
});
