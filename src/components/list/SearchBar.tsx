// Filters live, unlike the map search bar.
import React from "react";
import { View, TextInput, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Props {
  value: string;
  onChangeText: (text: string) => void;
  /** Prefills the field, used to restore a persisted search term after
   *  the app restarts. Only applied when this value actually changes.*/
  placeholder?: string;
}

export default function SearchBar({
  value,
  onChangeText,
  placeholder = "",
}: Props) {
  return (
    <View style={styles.container}>
      <Ionicons name="search" size={16} color="#888" style={styles.icon} />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#aaa"
        autoCapitalize="none"
        autoCorrect={false}
      />
      {value.length > 0 && (
        <TouchableOpacity onPress={() => onChangeText("")} hitSlop={8}>
          <Ionicons name="close-circle" size={18} color="#ccc" />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#eee",
    paddingHorizontal: 12,
    marginHorizontal: 12,
    marginBottom: 8,
    height: 40,
  },
  icon: { marginRight: 8 },
  input: { flex: 1, fontSize: 15, color: "#1a1a1a" },
});
