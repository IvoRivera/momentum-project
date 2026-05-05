import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Modal } from 'react-native';
import { BlurView } from 'expo-blur';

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

  const getStatusColor = () => {
    if (remainingPauseTime <= 10) return '#ef4444'; // Red
    if (remainingPauseTime <= 30) return '#f97316'; // Orange
    if (remainingPauseTime <= 50) return '#eab308'; // Yellow
    return '#4ade80'; // Green
  };

  const getStatusMessage = () => {
    if (remainingPauseTime <= 0) return 'DEDUCCIÓN APLICADA';
    if (remainingPauseTime <= 10) {
      const penalty = fails === 0 ? '10 PTS' : '30%';
      return `¡STRIKE INMINENTE! (${penalty})`;
    }
    if (remainingPauseTime <= 30) {
      const penalty = fails === 0 ? '10 pts' : '30%';
      return `Pérdida de ${penalty} pronto`;
    }
    if (remainingPauseTime <= 50) return 'Pausa terminando...';
    return 'Momento de respiro';
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <BlurView intensity={80} tint="dark" style={styles.container}>
        <View style={styles.content}>
          <Text style={[styles.statusMessage, { color: getStatusColor() }]}>
            {getStatusMessage()}
          </Text>
          
          <Text style={styles.title}>REGRESA EN</Text>
          <Text style={[styles.timer, remainingPauseTime <= 10 && styles.timerUrgent]}>
            {remainingPauseTime}s
          </Text>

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
    </Modal>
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
  statusMessage: {
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1.5,
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  title: {
    color: '#666',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 5,
  },
  timer: {
    color: '#fff',
    fontSize: 72,
    fontWeight: '900',
    marginBottom: 40,
  },
  timerUrgent: {
    color: '#ff4444',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 40,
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
