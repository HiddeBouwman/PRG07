// Tracks the user's real-time location, updating as they move.
import { useEffect, useRef, useState } from "react";
import * as Location from "expo-location";

export interface UserCoords {
  latitude: number;
  longitude: number;
  heading: number | null;
}

interface UseUserLocationResult {
  location: UserCoords | null;
  /** True if location permission was denied, the caller renders the
   *  translated message for this. */
  permissionDenied: boolean;
  permissionGranted: boolean;
}

export function useUserLocation(): UseUserLocationResult {
  const [location, setLocation] = useState<UserCoords | null>(null);
  const [permissionDenied, setPermissionDenied] = useState(false);
  const [permissionGranted, setPermissionGranted] = useState(false);
  const subscriptionRef = useRef<Location.LocationSubscription | null>(null);

  useEffect(() => {
    let isMounted = true;

    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (!isMounted) return;

      if (status !== "granted") {
        setPermissionDenied(true);
        setPermissionGranted(false);
        return;
      }
      setPermissionGranted(true);

      // Subscribe to live updates: fires again whenever the user moves
      // more than ~10 meters or every 5 seconds, whichever comes first.
      // This does cause a lot of battery drain, it's a deliberate choice.
      subscriptionRef.current = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 5000,
          distanceInterval: 10,
        },
        (pos) => {
          if (!isMounted) return;
          setLocation({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
            heading: pos.coords.heading,
          });
        },
      );
    })();

    return () => {
      isMounted = false;
      subscriptionRef.current?.remove();
    };
  }, []);

  return { location, permissionDenied, permissionGranted };
}
