// Name-only search on the map.
// Search does NOT filter live, it only commits when the user submits via
// the keyboard's return/search key.

import React, { useState, useEffect } from "react";
import { View, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLanguage } from "../../context/LanguageContext";

interface Props {
  onSearch: (name: string) => void;
  compact?: boolean;
  /** Prefills the field, used to restore a persisted search term after
   *  the app restarts. Only applied when this value actually changes.*/
  initialValue?: string;
}

export default function MapSearchBar({
  onSearch,
  compact = false,
  initialValue,
}: Props) {
  const { t } = useLanguage();
  const [name, setName] = useState(initialValue ?? "");

  useEffect(() => {
    if (initialValue !== undefined) {
      setName(initialValue);
    }
  }, [initialValue]);

  const submit = (next: string) => onSearch(next.trim());

  const clear = () => {
    setName("");
    submit("");
  };

  return (
    <View style={[styles.container, compact && styles.containerCompact]}>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder={t.map.searchPlaceholder}
        placeholderTextColor="#aaa"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        onSubmitEditing={() => submit(name)}
      />
      {name.length > 0 && (
        <TouchableOpacity onPress={clear} hitSlop={8}>
          <Ionicons name="close-circle" size={16} color="#ccc" />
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
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  containerCompact: { paddingVertical: 10 },
  input: { flex: 1, fontSize: 14, color: "#1a1a1a" },
});
