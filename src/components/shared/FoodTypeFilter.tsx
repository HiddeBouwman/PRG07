// A button that opens a modal with checkboxes, letting the user select
// multiple food types (restaurant, cafe, fast_food, bar) at once.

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
import { FoodType } from "../../types";
import { useLanguage } from "../../context/LanguageContext";

interface Props {
  allTypes: FoodType[];
  selectedTypes: FoodType[];
  onChange: (types: FoodType[]) => void;
  /** When true, removes the default horizontal margins, for use inside a
   *  parent that already controls its own width/position (the map's
   *  floating controls column). Defaults to false (list-screen behavior). */
  fullWidth?: boolean;
}

export default function FoodTypeFilter({
  allTypes,
  selectedTypes,
  onChange,
  fullWidth = false,
}: Props) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  const typeLabels: Record<FoodType, string> = t.filter.types;

  const toggleType = (type: FoodType) => {
    if (selectedTypes.includes(type)) {
      onChange(selectedTypes.filter((x) => x !== type));
    } else {
      onChange([...selectedTypes, type]);
    }
  };

  const clearAll = () => onChange([]);

  const buttonLabel =
    selectedTypes.length === 0
      ? t.filter.allTypes
      : selectedTypes.length === 1
        ? typeLabels[selectedTypes[0]]
        : t.filter.typesSelected.replace(
            "{count}",
            String(selectedTypes.length),
          );

  return (
    <>
      <TouchableOpacity
        style={[styles.trigger, fullWidth && styles.triggerFullWidth]}
        onPress={() => setOpen(true)}
      >
        <Text style={styles.triggerText}>{buttonLabel}</Text>
        <Ionicons name="chevron-down" size={16} color="#e2603a" />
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
            <View style={styles.dropdownHeader}>
              <Text style={styles.dropdownTitle}>{t.filter.filterByType}</Text>
              <TouchableOpacity onPress={clearAll}>
                <Text style={styles.clearText}>{t.filter.clearFilter}</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={allTypes}
              keyExtractor={(item) => item}
              renderItem={({ item }) => {
                const checked = selectedTypes.includes(item);
                return (
                  <TouchableOpacity
                    style={styles.row}
                    onPress={() => toggleType(item)}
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
                    <Text style={styles.rowText}>{typeLabels[item]}</Text>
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
    justifyContent: "space-between",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e2603a",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginHorizontal: 12,
    marginBottom: 8,
  },
  triggerText: { color: "#e2603a", fontWeight: "500" },
  triggerFullWidth: { marginHorizontal: 0 },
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
    maxHeight: 360,
  },
  dropdownHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  dropdownTitle: { fontSize: 16, fontWeight: "700" },
  clearText: { color: "#2980b9", fontSize: 13 },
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
  checkboxChecked: { backgroundColor: "#e2603a", borderColor: "#e2603a" },
  rowText: { fontSize: 15, color: "#1a1a1a" },
  doneButton: {
    marginTop: 12,
    backgroundColor: "#e2603a",
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: "center",
  },
  doneButtonText: { color: "#fff", fontWeight: "600" },
});
