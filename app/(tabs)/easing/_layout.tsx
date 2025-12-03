import React from "react";
import { Tabs } from "expo-router";
import { useColorScheme } from "react-native";

export default function EasingTabsLayout() {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: isDark ? "#020617" : "#EFF6FF",
        },
        headerTintColor: isDark ? "#F9FAFB" : "#111827",
        tabBarActiveTintColor: "#2563EB",
        tabBarInactiveTintColor: "#6B7280",
        tabBarStyle: {
          backgroundColor: isDark ? "#020617" : "#FFFFFF",
        },
      }}
    >
      <Tabs.Screen
        name="easing"
        options={{
          title: "easing",
        }}
      />
    </Tabs>
  );
}
