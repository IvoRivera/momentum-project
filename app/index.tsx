import React, { useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { useTimerStore } from '../src/store/timerStore';
import { useAuthStore } from '../src/store/authStore';
import { usePresence } from '../src/hooks/usePresence';

export default function TimerScreen() {
  const router = useRouter();
  const { elapsed, isActive, startTimer, stopTimer, tick, syncSession } = useTimerStore();
  const { clientId, initialize: initAuth } = useAuthStore();
  const { total: presenceCount } = usePresence();

  useEffect(() => {
    initAuth().then(() => {
      const id = useAuthStore.getState().clientId;
      if (id) syncSession(id);
    });
  }, [initAuth, syncSession]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && clientId) {
      interval = setInterval(() => {
        tick(clientId);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, tick, clientId]);

  useEffect(() => {
    if (Platform.OS === 'web') {
      if (isActive) {
        document.title = `${formatTime(elapsed)} - Momentum`;
      } else {
        document.title = 'Momentum';
      }
    }
  }, [elapsed, isActive]);

  const handleToggle = () => {
    if (clientId) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      if (isActive) {
        stopTimer();
      } else {
        startTimer(clientId);
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const isMomentumReached = elapsed >= 300;

  return (
    <View style={[styles.container, isMomentumReached && styles.containerReached]}>
      <TouchableOpacity 
        style={styles.presenceContainer} 
        onPress={() => router.push('/lobby')}
      >
        <Text style={styles.presenceText}>● {presenceCount} {presenceCount === 1 ? 'persona enfocada' : 'personas enfocadas'}</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.button, isActive && styles.buttonActive]} 
        onPress={handleToggle}
        activeOpacity={0.8}
      >
        <Text style={styles.timerText}>{formatTime(elapsed)}</Text>
        <Text style={styles.buttonLabel}>
          {isActive ? (isMomentumReached ? 'MOMENTUM' : 'ENFOQUE') : 'INICIAR'}
        </Text>
      </TouchableOpacity>

      {isMomentumReached && (
        <Text style={styles.congratsText}>¡Momentum alcanzado!</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerReached: {
    backgroundColor: '#051b11',
  },
  presenceContainer: {
    position: 'absolute',
    top: 60,
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  presenceText: {
    color: '#aaa',
    fontSize: 14,
    fontWeight: '600',
  },
  button: {
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: '#1a1a1a',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#333',
  },
  buttonActive: {
    borderColor: '#4ade80',
    backgroundColor: '#000',
  },
  timerText: {
    color: '#fff',
    fontSize: 72,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  buttonLabel: {
    color: '#4ade80',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    letterSpacing: 2,
  },
  congratsText: {
    color: '#4ade80',
    marginTop: 40,
    fontSize: 16,
    fontWeight: '600',
  }
});
