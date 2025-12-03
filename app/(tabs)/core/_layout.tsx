import React from "react";
import { Tabs } from "expo-router";
import { useColorScheme } from "react-native";

export default function AnimatedTabsLayout() {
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
        name="shared-values"
        options={{
          title: "shared values",
        }}
      />
      <Tabs.Screen
        name="animated-styles"
        options={{
          title: "animated styles",
        }}
      />
      <Tabs.Screen
        name="animated-props"
        options={{
          title: "animated props",
        }}
      />
      <Tabs.Screen
        name="derived-values"
        options={{
          title: "derived values",
        }}
      />
      <Tabs.Screen
        name="animated-component"
        options={{
          title: "animated component",
        }}
      />
      <Tabs.Screen
        name="cancel-animation"
        options={{
          title: "cancel animation",
        }}
      />
    </Tabs>
  );
}
