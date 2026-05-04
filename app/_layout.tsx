import React, { useEffect } from 'react';
import { AppState } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { DebugOverlay } from '../src/components/DebugOverlay';
import { useTimerStore } from '../src/store/timerStore';
import { useAuth } from '../src/hooks/useAuth';

export default function Layout() {
  useAuth();

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (nextAppState === 'active') {
        const { isActive, lastInteraction, stopTimer } = useTimerStore.getState();
        const inactiveMs = Date.now() - lastInteraction;
        
        // Ghost Stop: Background inactivity > 1 hour
        if (isActive && inactiveMs > 3600000) {
          stopTimer();
        }
      }
    });

    return () => subscription.remove();
  }, []);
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
