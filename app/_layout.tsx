import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="screens/LoginScreen" />
      <Stack.Screen name="screens/VerifyScreen" />
    </Stack>
  );
}