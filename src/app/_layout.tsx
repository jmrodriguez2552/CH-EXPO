import React from 'react';
import { Stack } from 'expo-router';

export default function RootLayout(): React.JSX.Element {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="admin" />
      <Stack.Screen name="add-employee" />
      <Stack.Screen name="view-employees" />
      <Stack.Screen name="edit-employee" />
      <Stack.Screen name="empleado" />
    </Stack>
  );
}
