import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { DebugOverlay } from '../src/components/DebugOverlay';

import { useAuth } from '../src/hooks/useAuth';

export default function Layout() {
  useAuth();
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#000' },
        }}
      />
      <DebugOverlay />
    </>
  );
}
