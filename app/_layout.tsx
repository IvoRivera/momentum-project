import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { DebugOverlay } from '../src/components/DebugOverlay';

export default function Layout() {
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
