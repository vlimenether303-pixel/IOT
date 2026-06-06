import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack>
      {/* This hides the default white web header so our custom UI takes over */}
      <Stack.Screen name="index" options={{ headerShown: false }} />
    </Stack>
  );
}