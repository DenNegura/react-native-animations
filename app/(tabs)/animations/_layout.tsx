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
        name="timing"
        options={{
          title: "timing",
        }}
      />
      <Tabs.Screen
        name="spring"
        options={{
          title: "spring",
        }}
      />
      <Tabs.Screen
        name="decay"
        options={{
          title: "decay",
        }}
      />
      <Tabs.Screen
        name="interpolate"
        options={{
          title: "interpolate",
        }}
      />
      <Tabs.Screen
        name="sequence"
        options={{
          title: "sequence",
        }}
      />
      <Tabs.Screen
        name="repeate"
        options={{
          title: "repeat"
        }}
        />
        <Tabs.Screen
        name="delay"
        options={{
          title: "delay"
        }}
        />
    </Tabs>
  );
}
