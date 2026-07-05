import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HotspotListScreen from "../screens/HotspotListScreen";
import HotspotMapScreen from "../screens/HotspotMapScreen";
import SettingsScreen from "../screens/SettingsScreen";
import { useLanguage } from "../context/LanguageContext";
import { RootTabParamList } from "../types";

const Tab = createBottomTabNavigator<RootTabParamList>();

type IoniconName = keyof typeof Ionicons.glyphMap;

const TAB_ICONS: Record<
  keyof RootTabParamList,
  { active: IoniconName; inactive: IoniconName }
> = {
  ListTab: { active: "list", inactive: "list-outline" },
  MapTab: { active: "map", inactive: "map-outline" },
  SettingsTab: { active: "settings", inactive: "settings-outline" },
};

export default function BottomTabNavigator() {
  const { t } = useLanguage();

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerStyle: { backgroundColor: "#e2603a" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "700" },
          tabBarActiveTintColor: "#e2603a",
          tabBarInactiveTintColor: "#999",
          tabBarIcon: ({ focused, color, size }) => {
            const icons = TAB_ICONS[route.name];
            return (
              <Ionicons
                name={focused ? icons.active : icons.inactive}
                size={size}
                color={color}
              />
            );
          },
        })}
      >
        <Tab.Screen
          name="ListTab"
          component={HotspotListScreen}
          options={{ title: "Food Spots", tabBarLabel: t.tabs.list }}
        />
        <Tab.Screen
          name="MapTab"
          component={HotspotMapScreen}
          options={({ route }) => ({
            title: route.params?.hotspot?.name ?? t.tabs.map,
            tabBarLabel: t.tabs.map,
          })}
        />
        <Tab.Screen
          name="SettingsTab"
          component={SettingsScreen}
          options={{ title: t.tabs.settings, tabBarLabel: t.tabs.settings }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
