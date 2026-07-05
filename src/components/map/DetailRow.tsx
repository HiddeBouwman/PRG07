// address, phone, website, etc.

import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Props {
  icon: keyof typeof Ionicons.glyphMap;
  text: string;
  onPress?: () => void;
}

export default function DetailRow({ icon, text, onPress }: Props) {
  const Wrapper = onPress ? TouchableOpacity : View;
  return (
    <Wrapper style={styles.row} onPress={onPress}>
      <Ionicons name={icon} size={16} color="#888" style={styles.icon} />
      <Text style={[styles.text, onPress && styles.textLink]}>{text}</Text>
    </Wrapper>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "flex-start", marginBottom: 6 },
  icon: { marginRight: 8, marginTop: 2 },
  text: { fontSize: 13, color: "#444", flexShrink: 1 },
  textLink: { color: "#2980b9" },
});
