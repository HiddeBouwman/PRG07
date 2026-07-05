// Gates access to favorites/notes behind a one-time-per-session biometric
// check (Face ID / Touch ID / fingerprint). Deliberately session-only, not
// persisted: unlocking again after a full app restart is the whole point
// of it being a security measure, and re-prompting on every single tap
// would be annoying, so once unlocked, it stays unlocked until the app
// is fully closed and reopened.

// Does not ask for Face-ID or Touch-ID properly on IOS, known issue :(

import React, { createContext, useContext, useState, ReactNode } from "react";
import { Platform } from "react-native";
import * as LocalAuthentication from "expo-local-authentication";

interface BiometricContextValue {
  isUnlocked: boolean;
  /** Prompts Face ID/Touch ID/fingerprint if needed. Returns true if
   *  access is (now) granted. Automatically grants access without a
   *  prompt on web or on devices with no biometric hardware/enrollment,
   *  so those users are never locked out of a feature that can't
   *  actually be secured there anyway (Deliberate design choice btw). */
  unlock: (promptMessage: string) => Promise<boolean>;
}

const BiometricContext = createContext<BiometricContextValue>({
  isUnlocked: false,
  unlock: async () => true,
});

export function BiometricProvider({ children }: { children: ReactNode }) {
  const [isUnlocked, setIsUnlocked] = useState(false);

  const unlock = async (promptMessage: string): Promise<boolean> => {
    if (isUnlocked) return true;

    // No real biometric hardware to gate this on web, don't block the
    // feature there, just allow it.
    if (Platform.OS === "web") {
      setIsUnlocked(true);
      return true;
    }

    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      if (!hasHardware || !isEnrolled) {
        // No Face ID/Touch ID/fingerprint set up on this device, don't
        // lock the user out of their own data over a device limitation.
        setIsUnlocked(true);
        return true;
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage,
      });
      if (result.success) {
        setIsUnlocked(true);
        return true;
      }
      return false;
    } catch (e) {
      console.warn("Biometric authentication failed", e);
      return false;
    }
  };

  return (
    <BiometricContext.Provider value={{ isUnlocked, unlock }}>
      {children}
    </BiometricContext.Provider>
  );
}

export function useBiometric(): BiometricContextValue {
  return useContext(BiometricContext);
}
