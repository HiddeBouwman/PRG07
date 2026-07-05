import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Switch,
  Modal,
  FlatList,
} from "react-native";
import { useLayout } from "../context/LayoutContext";
import { useLanguage } from "../context/LanguageContext";
import { useHotspots } from "../context/HotspotsContext";
import { LANGUAGE_LABELS, SUPPORTED_LANGUAGES } from "../i18n";
import { LayoutMode } from "../types";

const MODES: LayoutMode[] = ["list", "grid"];

export default function SettingsScreen() {
  const {
    layoutMode,
    setLayoutMode,
    columns,
    windowWidth,
    showDistance,
    setShowDistance,
    density,
  } = useLayout();
  const { language, setLanguage, t } = useLanguage();
  const {
    hotspots,
    loading,
    isOfflineAvailable,
    offlineCachedAt,
    makeOfflineAvailable,
    clearOfflineCache,
  } = useHotspots();
  const [languagePickerOpen, setLanguagePickerOpen] = useState(false);
  const isCompact = density === "compact";
  const canMakeOffline = !loading && hotspots.length > 0;

  const widthText = t.settings.currentWidth
    .replace("{width}", String(Math.round(windowWidth)))
    .replace("{columns}", String(columns))
    .replace(
      "{density}",
      density === "compact"
        ? t.settings.densityCompact
        : t.settings.densityRoomy,
    );

  const cachedAtText = offlineCachedAt
    ? t.settings.offline.available.replace(
        "{date}",
        new Date(offlineCachedAt).toLocaleString(language),
      )
    : t.settings.offline.notAvailable;

  return (
    <View style={[styles.container, isCompact && styles.containerCompact]}>
      <Text style={[styles.label, isCompact && styles.labelCompact]}>
        {t.settings.layoutMode}
      </Text>
      <View style={styles.optionsRow}>
        {MODES.map((mode) => (
          <TouchableOpacity
            key={mode}
            style={[
              styles.option,
              isCompact && styles.optionCompact,
              layoutMode === mode && styles.optionActive,
            ]}
            onPress={() => setLayoutMode(mode)}
          >
            <Text
              style={[
                styles.optionText,
                layoutMode === mode && styles.optionTextActive,
              ]}
            >
              {mode === "list" ? t.settings.list : t.settings.grid}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.hint}>{widthText}</Text>

      <View style={[styles.divider, isCompact && styles.dividerCompact]} />

      <View style={styles.switchRow}>
        <View style={styles.switchLabelBlock}>
          <Text style={[styles.label, isCompact && styles.labelCompact]}>
            {t.settings.showDistance}
          </Text>
          <Text style={styles.switchDescription}>
            {t.settings.showDistanceDescription}
          </Text>
        </View>
        <Switch
          value={showDistance}
          onValueChange={setShowDistance}
          trackColor={{ true: "#e2603a" }}
        />
      </View>

      <View style={[styles.divider, isCompact && styles.dividerCompact]} />

      <Text style={[styles.label, isCompact && styles.labelCompact]}>
        {t.settings.language}
      </Text>
      <TouchableOpacity
        style={styles.languageTrigger}
        onPress={() => setLanguagePickerOpen(true)}
      >
        <Text style={styles.languageTriggerText}>
          {LANGUAGE_LABELS[language]}
        </Text>
      </TouchableOpacity>

      <Modal
        visible={languagePickerOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setLanguagePickerOpen(false)}
      >
        <TouchableOpacity
          style={styles.backdrop}
          activeOpacity={1}
          onPress={() => setLanguagePickerOpen(false)}
        >
          <View style={styles.dropdown} onStartShouldSetResponder={() => true}>
            <FlatList
              data={SUPPORTED_LANGUAGES}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.languageRow}
                  onPress={() => {
                    setLanguage(item);
                    setLanguagePickerOpen(false);
                  }}
                >
                  <Text
                    style={[
                      styles.languageRowText,
                      item === language && styles.languageRowTextActive,
                    ]}
                  >
                    {LANGUAGE_LABELS[item]}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      <View style={[styles.divider, isCompact && styles.dividerCompact]} />

      <Text style={[styles.label, isCompact && styles.labelCompact]}>
        {t.settings.offline.title}
      </Text>
      <Text style={styles.switchDescription}>
        {t.settings.offline.description}
      </Text>
      <Text style={styles.offlineStatus}>{cachedAtText}</Text>

      {!canMakeOffline && (
        <Text style={styles.offlineHint}>
          {t.settings.offline.needsDataFirst}
        </Text>
      )}

      <View style={styles.offlineButtonsRow}>
        <TouchableOpacity
          style={[
            styles.offlineButton,
            !canMakeOffline && styles.offlineButtonDisabled,
          ]}
          onPress={makeOfflineAvailable}
          disabled={!canMakeOffline}
        >
          <Text style={styles.offlineButtonText}>
            {t.settings.offline.makeAvailable}
          </Text>
        </TouchableOpacity>
        {isOfflineAvailable && (
          <TouchableOpacity
            style={styles.offlineClearButton}
            onPress={clearOfflineCache}
          >
            <Text style={styles.offlineClearButtonText}>
              {t.settings.offline.clearCache}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  containerCompact: { padding: 12 },
  label: { fontSize: 16, fontWeight: "600", marginBottom: 4 },
  labelCompact: { fontSize: 14, marginBottom: 2 },
  optionsRow: { flexDirection: "row", gap: 12, marginTop: 8 },
  option: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e2603a",
  },
  optionCompact: { paddingVertical: 6, paddingHorizontal: 14 },
  optionActive: { backgroundColor: "#e2603a" },
  optionText: { color: "#e2603a", fontWeight: "500" },
  optionTextActive: { color: "#fff" },
  hint: { marginTop: 20, color: "#888", fontSize: 13 },
  divider: { height: 1, backgroundColor: "#eee", marginVertical: 24 },
  dividerCompact: { marginVertical: 14 },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  switchLabelBlock: { flex: 1, marginRight: 12 },
  switchDescription: { color: "#888", fontSize: 13, marginTop: 2 },
  languageTrigger: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: "#e2603a",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignSelf: "flex-start",
  },
  languageTriggerText: { color: "#e2603a", fontWeight: "500" },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    padding: 32,
  },
  dropdown: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 8,
    maxHeight: 320,
  },
  languageRow: { paddingVertical: 12, paddingHorizontal: 12 },
  languageRowText: { fontSize: 15, color: "#1a1a1a" },
  languageRowTextActive: { color: "#e2603a", fontWeight: "700" },
  offlineStatus: {
    color: "#1a1a1a",
    fontSize: 13,
    marginTop: 8,
    fontWeight: "500",
  },
  offlineHint: { color: "#c0392b", fontSize: 12, marginTop: 6 },
  offlineButtonsRow: { flexDirection: "row", gap: 10, marginTop: 12 },
  offlineButton: {
    backgroundColor: "#e2603a",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  offlineButtonDisabled: { backgroundColor: "#e0b6a8" },
  offlineButtonText: { color: "#fff", fontWeight: "600" },
  offlineClearButton: {
    borderWidth: 1,
    borderColor: "#c0392b",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  offlineClearButtonText: { color: "#c0392b", fontWeight: "600" },
});
