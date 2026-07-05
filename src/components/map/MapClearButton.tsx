// "X" button that clears the currently selected hotspot. By default it's
// a small floating pill; pass `inline` to render it as a plain icon button
// instead, for placing inside a panel header (next to the favorite star).

import React from "react";
import { TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Props {
  onPress: () => void;
  inline?: boolean;
  size?: number;
}

export default function MapClearButton({
  onPress,
  inline = false,
  size = 22,
}: Props) {
  return (
    <TouchableOpacity
      style={inline ? styles.inlineButton : styles.floatingButton}
      onPress={onPress}
      hitSlop={8} // awesome name
    >
      <Ionicons name="close" size={size} color="#1a1a1a" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  floatingButton: {
    backgroundColor: "#fff",
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  inlineButton: {
    padding: 4,
  },
});
