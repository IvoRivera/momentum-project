import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

interface PauseOverlayProps {
  visible: boolean;
  onResume: () => void;
  onStop: () => void;
  elapsed: number;
  points: number;
  bankedPoints: number;
  shields: number;
  fails: number;
  remainingPauseTime: number;
}

export const PauseOverlay = ({ 
  visible, onResume, onStop, elapsed, points, bankedPoints, shields, fails, remainingPauseTime 
}: PauseOverlayProps) => {
  if (!visible) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Animated.View 
      entering={FadeIn.duration(300)} 
      exiting={FadeOut.duration(300)} 
      style={StyleSheet.absoluteFill}
    >
      <BlurView intensity={80} tint="dark" style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>Momentum Pausado</Text>
          
          <View style={styles.countdownBox}>
            <Text style={styles.countdownLabel}>REGRESA EN</Text>
            <Text style={[styles.countdownValue, remainingPauseTime < 10 && { color: '#ff4444' }]}>
              {formatTime(remainingPauseTime)}
            </Text>
          </View>

          <View style={styles.statsContainer}>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>✦ {bankedPoints}</Text>
              <Text style={styles.statLabel}>ASEGURADOS</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>🔒 {points}</Text>
              <Text style={styles.statLabel}>PENDIENTES</Text>
            </View>
          </View>

          {fails > 0 && (
            <View style={styles.strikesContainer}>
              <Text style={styles.strikeText}>STRIKE {fails === 1 ? 'I' : 'II'}</Text>
            </View>
          )}

          <TouchableOpacity 
            style={styles.resumeButton} 
            onPress={onResume}
            activeOpacity={0.8}
          >
            <Text style={styles.resumeButtonText}>RESUMIR</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.stopButton} 
            onPress={onStop}
            activeOpacity={0.6}
          >
            <Text style={styles.stopButtonText}>Finalizar Sesión</Text>
          </TouchableOpacity>

          <View style={styles.shieldInfo}>
            <Text style={styles.shieldText}>🛡️ {shields} escudos restantes</Text>
          </View>
        </View>
      </BlurView>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    width: '85%',
    alignItems: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: -0.5,
    marginBottom: 20,
  },
  countdownBox: {
    alignItems: 'center',
    marginBottom: 40,
  },
  countdownLabel: {
    color: '#666',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
  },
  countdownValue: {
    color: '#fff',
    fontSize: 48,
    fontWeight: '900',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 40,
  },
  strikesContainer: {
    backgroundColor: 'rgba(255, 68, 68, 0.2)',
    paddingHorizontal: 20,
    paddingVertical: 5,
    borderRadius: 15,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#ff4444',
  },
  strikeText: {
    color: '#ff4444',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 2,
  },
  statBox: {
    alignItems: 'center',
  },
  statValue: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '800',
  },
  statLabel: {
    color: '#666',
    fontSize: 10,
    fontWeight: '800',
    marginTop: 4,
    letterSpacing: 1,
  },
  resumeButton: {
    width: 220,
    height: 60,
    backgroundColor: '#fff',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#fff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
  },
  resumeButtonText: {
    color: '#000',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 2,
  },
  stopButton: {
    marginTop: 30,
    padding: 10,
  },
  stopButtonText: {
    color: '#ff4444',
    fontSize: 14,
    fontWeight: '700',
    opacity: 0.8,
  },
  shieldInfo: {
    marginTop: 50,
    paddingHorizontal: 15,
    paddingVertical: 8,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
  },
  shieldText: {
    color: '#3b82f6',
    fontSize: 12,
    fontWeight: '800',
  }
});
