import { Drawer } from "expo-router/drawer";

export default function RootLayout() {
  return (
    <Drawer>
      <Drawer.Screen
        name="core"
        options={{
          drawerLabel: "Core",
        }}
      />
      <Drawer.Screen
        name="animations"
        options={{
          drawerLabel: "Animations",
        }}
      />
      <Drawer.Screen
        name="easing"
        options={{
          drawerLabel: "Easing",
        }}
      />
    </Drawer>
  );
}
