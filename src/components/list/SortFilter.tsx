// Lets the user toggle sort criteria on/off. When multiple are active,
// they always combine in a fixed priority order: favorites > distance >
// alphabetical, selection only decides which are active, not the order.

import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SortKey } from "../../types";
import { useLanguage } from "../../context/LanguageContext";

interface Props {
  selectedKeys: SortKey[];
  onChange: (keys: SortKey[]) => void;
}

// Fixed priority order, shown in the dropdown in this order too, so the
// hierarchy is visually obvious.
const PRIORITY_ORDER: SortKey[] = ["favorites", "distance", "alphabetical"];

export default function SortFilter({ selectedKeys, onChange }: Props) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  const sortLabels: Record<SortKey, string> = {
    favorites: t.sort.favorites,
    distance: t.sort.distance,
    alphabetical: t.sort.alphabetical,
  };

  const toggleKey = (key: SortKey) => {
    if (selectedKeys.includes(key)) {
      onChange(selectedKeys.filter((k) => k !== key));
    } else {
      onChange([...selectedKeys, key]);
    }
  };

  const activeInOrder = PRIORITY_ORDER.filter((k) => selectedKeys.includes(k));
  const buttonLabel =
    activeInOrder.length === 0
      ? t.sort.noSort
      : activeInOrder.map((k) => sortLabels[k].split(" ")[0]).join(" › ");

  return (
    <>
      <TouchableOpacity style={styles.trigger} onPress={() => setOpen(true)}>
        <Ionicons name="swap-vertical" size={16} color="#2980b9" />
        <Text style={styles.triggerText} numberOfLines={1}>
          {buttonLabel}
        </Text>
        <Ionicons name="chevron-down" size={16} color="#2980b9" />
      </TouchableOpacity>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        <TouchableOpacity
          style={styles.backdrop}
          activeOpacity={1}
          onPress={() => setOpen(false)}
        >
          <View style={styles.dropdown} onStartShouldSetResponder={() => true}>
            <Text style={styles.dropdownTitle}>{t.sort.title}</Text>
            <Text style={styles.dropdownSubtitle}>{t.sort.subtitle}</Text>
            <FlatList
              data={PRIORITY_ORDER}
              keyExtractor={(item) => item}
              renderItem={({ item }) => {
                const checked = selectedKeys.includes(item);
                const priorityIndex = activeInOrder.indexOf(item);
                return (
                  <TouchableOpacity
                    style={styles.row}
                    onPress={() => toggleKey(item)}
                  >
                    <View
                      style={[
                        styles.checkbox,
                        checked && styles.checkboxChecked,
                      ]}
                    >
                      {checked && (
                        <Ionicons name="checkmark" size={14} color="#fff" />
                      )}
                    </View>
                    <Text style={styles.rowText}>{sortLabels[item]}</Text>
                    {checked && priorityIndex >= 0 && (
                      <View style={styles.priorityBadge}>
                        <Text style={styles.priorityBadgeText}>
                          {priorityIndex + 1}
                        </Text>
                      </View>
                    )}
                  </TouchableOpacity>
                );
              }}
            />
            <TouchableOpacity
              style={styles.doneButton}
              onPress={() => setOpen(false)}
            >
              <Text style={styles.doneButtonText}>{t.common.done}</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  trigger: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#2980b9",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginHorizontal: 12,
    marginBottom: 8,
  },
  triggerText: { color: "#2980b9", fontWeight: "500", flexShrink: 1 },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    padding: 32,
  },
  dropdown: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    maxHeight: 380,
  },
  dropdownTitle: { fontSize: 16, fontWeight: "700" },
  dropdownSubtitle: {
    fontSize: 12,
    color: "#888",
    marginTop: 4,
    marginBottom: 8,
  },
  row: { flexDirection: "row", alignItems: "center", paddingVertical: 10 },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: "#ccc",
    marginRight: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxChecked: { backgroundColor: "#2980b9", borderColor: "#2980b9" },
  rowText: { fontSize: 15, color: "#1a1a1a", flex: 1 },
  priorityBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#2980b9",
    justifyContent: "center",
    alignItems: "center",
  },
  priorityBadgeText: { color: "#fff", fontSize: 11, fontWeight: "700" },
  doneButton: {
    marginTop: 12,
    backgroundColor: "#2980b9",
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: "center",
  },
  doneButtonText: { color: "#fff", fontWeight: "600" },
});
