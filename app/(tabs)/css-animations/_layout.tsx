import React from "react";
import { Tabs } from "expo-router";
import { useColorScheme } from "react-native";

export default function CssAnimationTabsLayout() {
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
        name="animation-name"
        options={{
          title: "animation name",
        }}
      />
      <Tabs.Screen
        name="animation-duration"
        options={{
          title: "animation duration",
        }}
      />
      <Tabs.Screen
        name="animation-delay"
        options={{
          title: "animation delay",
        }}
      />
      <Tabs.Screen
        name="animation-timing-function"
        options={{
          title: "animation timing function",
        }}
      />
      <Tabs.Screen
        name="animation-direction"
        options={{
          title: "animation direction",
        }}
      />
      <Tabs.Screen
        name="animation-iteration-count"
        options={{
          title: "animation iteration count",
        }}
      />
      <Tabs.Screen
        name="animation-fill-mode"
        options={{
          title: "animation fill mode",
        }}
      />
      <Tabs.Screen
        name="animation-play-state"
        options={{
          title: "animation play state",
        }}
      />
    </Tabs>
  );
}
