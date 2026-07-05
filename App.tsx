// App.tsx
import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { LayoutProvider } from "./src/context/LayoutContext";
import { HotspotsProvider } from "./src/context/HotspotsContext";
import { TypeFilterProvider } from "./src/context/TypeFilterContext";
import { LanguageProvider } from "./src/context/LanguageContext";
import { BiometricProvider } from "./src/context/BiometricContext";
import BottomTabNavigator from "./src/navigation/BottomTabNavigator";

export default function App() {
  return (
    <SafeAreaProvider>
      <LanguageProvider>
        <LayoutProvider>
          <HotspotsProvider>
            <TypeFilterProvider>
              <BiometricProvider>
                <BottomTabNavigator />
              </BiometricProvider>
            </TypeFilterProvider>
          </HotspotsProvider>
        </LayoutProvider>
      </LanguageProvider>
    </SafeAreaProvider>
  );
}
