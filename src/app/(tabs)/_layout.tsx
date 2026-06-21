import { Stack, Tabs } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useMMKVBoolean } from "react-native-mmkv";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { View } from "react-native";

export default function TabsLayout() {
  const [darkmode] = useMMKVBoolean("darkmode");
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerTitleStyle: { color: "white" },
        headerStyle: { backgroundColor: "white" },
        tabBarActiveTintColor: "black",
        tabBarInactiveTintColor: "black",
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: "#e3e3e3",
          height: 70 + insets.bottom,
          paddingTop: 20,
          paddingBottom: insets.bottom,
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
        },
      }}
    >
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profil",
          headerTitleStyle: {
            fontSize: 24,
            fontWeight: "700",
            color: "#000",
          },
          tabBarIcon: ({ color, focused }) => (
            <View
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                borderWidth: focused ? 5 : 0,
                borderColor: focused ? "#0004eb" : "transparent",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons
                name={focused ? "person-circle" : "person-circle-outline"}
                size={34}
                color={color}
              />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="payment"
        options={{
          headerShown: false,
          tabBarIcon: ({ color, focused }) => (
            <View
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                borderWidth: focused ? 5 : 0,
                borderColor: focused ? "#0004eb" : "transparent",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons
                name={focused ? "card" : "card-outline"}
                size={33}
                color={color}
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="expenses"
        options={{
          title: "Expenses",
          headerTitleStyle: {
            fontSize: 24,
            fontWeight: "700",
            color: "#000",
          },
          tabBarIcon: ({ color, focused }) => (
            <View
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                borderWidth: focused ? 5 : 0,
                borderColor: focused ? "#0004eb" : "transparent",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons name="logo-usd" size={30} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          tabBarIcon: ({ color, focused }) => (
            <View
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                borderWidth: focused ? 5 : 0,
                borderColor: focused ? "#0004eb" : "transparent",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons name="add" size={35} color={color} />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
