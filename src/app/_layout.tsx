import "../../global.css";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMMKVBoolean } from "react-native-mmkv";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  const [darkmode, setDarkMode] = useMMKVBoolean("darkmode");

  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerStyle: { backgroundColor: "black" } }}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="user" options={{ headerShown: false }} />
        <Stack.Screen name="editUser" options={{ headerShown: false }} />
        <Stack.Screen name="addCart" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style={darkmode ? "dark" : "dark"} />
    </SafeAreaProvider>
  );
}
