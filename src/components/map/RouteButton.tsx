// Opens the device's default maps app with directions from the user's
// current location to a hotspot. Platform-specific URL schemes, with
// a universal Google Maps web fallback if nothing else can handle it.

import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Linking,
  Platform,
  Alert,
} from "react-native";
import { UserCoords } from "../../hooks/useUserLocation";
import { useLanguage } from "../../context/LanguageContext";

interface Props {
  destination: { latitude: number; longitude: number; name: string };
  origin?: UserCoords | null;
}

export default function RouteButton({ destination, origin }: Props) {
  const { t } = useLanguage();

  const openRoute = async () => {
    const { latitude, longitude } = destination;
    const label = encodeURIComponent(destination.name);

    // Build platform-specific deep links. Both fall back to a universal
    // Google Maps URL if the native scheme can't be opened.
    const iosUrl = origin
      ? `maps://app?saddr=${origin.latitude},${origin.longitude}&daddr=${latitude},${longitude}`
      : `maps://app?daddr=${latitude},${longitude}&q=${label}`;

    const androidUrl = `google.navigation:q=${latitude},${longitude}`;

    const webFallback = origin
      ? `https://www.google.com/maps/dir/?api=1&origin=${origin.latitude},${origin.longitude}&destination=${latitude},${longitude}`
      : `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;

    const primaryUrl = Platform.select({
      ios: iosUrl,
      android: androidUrl,
      default: webFallback,
    }) as string;

    try {
      const canOpen = await Linking.canOpenURL(primaryUrl);
      await Linking.openURL(canOpen ? primaryUrl : webFallback);
    } catch (e) {
      Alert.alert(t.common.mapOpenErrorTitle, t.common.mapOpenErrorMessage);
    }
  };

  return (
    <TouchableOpacity style={styles.button} onPress={openRoute}>
      <Text style={styles.buttonText}>{t.detail.routeButton}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#2980b9",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontWeight: "600" },
});
