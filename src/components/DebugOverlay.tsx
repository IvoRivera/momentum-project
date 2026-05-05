import React from 'react';
import { StyleSheet, Text, View, Platform } from 'react-native';
import { useTimerStore } from '../store/timerStore';
import { useAuthStore } from '../store/authStore';

export const DebugOverlay = () => {
  const { elapsed, isActive, sessionId, startTime } = useTimerStore();
  const { clientId } = useAuthStore();

  if (!__DEV__) return null;

  return (
    <View style={[styles.container, { pointerEvents: 'none' }]}>
      <Text style={styles.title}>DEV DEBUG</Text>
      <Text style={styles.text}>Client: {clientId?.slice(0, 8)}...</Text>
      <Text style={styles.text}>Active: {isActive ? 'YES' : 'NO'}</Text>
      <Text style={styles.text}>Session: {sessionId?.slice(0, 8) || 'NONE'}</Text>
      <Text style={styles.text}>Elapsed: {elapsed}s</Text>
      <Text style={styles.text}>Start: {startTime ? new Date(startTime).toLocaleTimeString() : 'N/A'}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 40,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.8)',
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#444',
    zIndex: 9999,
  },
  title: {
    color: '#ff4444',
    fontSize: 10,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  text: {
    color: '#0f0',
    fontSize: 10,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  }
});
