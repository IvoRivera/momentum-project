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
      const { isActive, lastInteraction, stopTimer, isPaused, shieldCharges, pauseTimer, registerInteraction } = useTimerStore.getState();
      
      if (nextAppState === 'active') {
        registerInteraction();
        if (isPaused) {
          pauseTimer(); // Resume if it was paused by shield
        } else {
          const inactiveMs = Date.now() - lastInteraction;
          // Ghost Stop: Background inactivity > 1 hour
          if (isActive && inactiveMs > 3600000) {
            stopTimer();
          }
        }
      } else {
        // App goes to background
        if (isActive && !isPaused && shieldCharges > 0) {
          pauseTimer(); // Activate shield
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
