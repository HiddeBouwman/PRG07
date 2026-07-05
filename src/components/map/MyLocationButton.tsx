// Floating button that re-centers the map on the user's current location.
// Only tested on IOS, no idea if it works on android. I hope it does.

import React from "react";
import { TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Props {
  onPress: () => void;
  bottomOffset?: number;
  rightOffset?: number;
  size?: number;
}

export default function MyLocationButton({
  onPress,
  bottomOffset = 24,
  rightOffset = 12,
  size = 44,
}: Props) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          bottom: bottomOffset,
          right: rightOffset,
          width: size,
          height: size,
          borderRadius: size / 2,
        },
      ]}
      onPress={onPress}
      hitSlop={8}
    >
      <Ionicons name="locate" size={size * 0.5} color="#2980b9" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    position: "absolute",
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
});
