import React, { useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Platform, PanResponder, Modal } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { BlurView } from 'expo-blur';

import { useTimerStore } from '../src/store/timerStore';
import { useAuthStore } from '../src/store/authStore';
import { usePresence } from '../src/hooks/usePresence';
import Animated, { 
  useAnimatedStyle, 
  withRepeat, 
  withTiming, 
  withSequence,
  useSharedValue,
  interpolateColor,
  FadeInDown,
  FadeOutUp,
  FadeIn
} from 'react-native-reanimated';

import { AuthModal } from '../src/components/AuthModal';
import { PaywallModal } from '../src/components/PaywallModal';
import { useAuth } from '../src/hooks/useAuth';
import { usePaywall } from '../src/hooks/usePaywall';
import { PauseOverlay } from '../src/components/PauseOverlay';
import { SessionSummary } from '../src/components/SessionSummary';

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

export default function TimerScreen() {
  const router = useRouter();
  const { signOut } = useAuth();
  const { shouldShowPaywall } = usePaywall();
  const [authVisible, setAuthVisible] = React.useState(false);
  const [paywallVisible, setPaywallVisible] = React.useState(false);
  const [showStats, setShowStats] = React.useState(false);
  const [confirmStop, setConfirmStop] = React.useState(false);
  const [summaryVisible, setSummaryVisible] = React.useState(false);
  const [lastSummaryData, setLastSummaryData] = React.useState({ elapsed: 0, points: 0 });
  const scale = useSharedValue(1);

  const panResponder = React.useMemo(() => PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: (_, gestureState) => Math.abs(gestureState.dy) > 10,
    onPanResponderRelease: (_, gestureState) => {
      if (gestureState.dy < -50) {
        setShowStats(true);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      }
    },
  }), []);

  useEffect(() => {
    if (shouldShowPaywall) {
      setPaywallVisible(true);
    }
  }, [shouldShowPaywall]);
  const { 
    elapsed, isActive, isGhosting, isPaused, shieldCharges, points, lastTick, totalPoints,
    testMode, toggleTestMode,
    startTimer, stopTimer, pauseTimer, tick, syncSession, syncPoints 
  } = useTimerStore();

  useEffect(() => {
    const handleUnload = () => {
      if (isActive) {
        // No async in unload, but we can try to send a Beacon or similar
      }
    };
    window.addEventListener('beforeunload', handleUnload);
    return () => window.removeEventListener('beforeunload', handleUnload);
  }, [isActive]);
  const pauseStartTime = useTimerStore(state => state.pauseStartTime);
  const sessionFails = useTimerStore(state => state.sessionFails);
  const bankedPoints = useTimerStore(state => state.bankedPoints);
  const { clientId, anonName, user, initialize: initAuth } = useAuthStore();
  const { total: presenceCount } = usePresence();
  const [showWelcome, setShowWelcome] = React.useState(false);

  useEffect(() => {
    if (user) syncPoints();
  }, [user]);

  useEffect(() => {
    if (anonName && !user) {
      setShowWelcome(true);
      const timer = setTimeout(() => setShowWelcome(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [anonName, user]);

  useEffect(() => {
    if (isActive) {
      scale.value = withRepeat(
        withSequence(
          withTiming(1.05, { duration: 2000 }),
          withTiming(1, { duration: 2000 })
        ),
        -1,
        true
      );
    } else {
      scale.value = withTiming(1);
    }
  }, [isActive]);

  const animatedButtonStyle = useAnimatedStyle(() => {
    const shadowColor = interpolateColor(
      elapsed,
      [0, 300],
      ['#4ade80', '#fbbf24']
    );

    return {
      transform: [{ scale: scale.value }],
      opacity: withTiming(isGhosting ? 0.3 : 1),
      ...(Platform.OS !== 'web' ? {
        shadowOpacity: withTiming(isActive ? 0.5 : 0),
        shadowRadius: withTiming(isActive ? 20 : 0),
        shadowColor,
      } : {
        // Simple boxShadow for web if desired, or skip to avoid warnings
        boxShadow: isActive ? `0px 0px 20px ${shadowColor}` : 'none'
      }),
      borderColor: interpolateColor(
        elapsed,
        [0, 300],
        ['#4ade80', '#fbbf24']
      )
    };
  });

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

  useEffect(() => {
    if (Platform.OS === 'web') {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.code === 'Space' && !authVisible && !summaryVisible) {
          e.preventDefault();
          handleToggle();
        }
        if (e.code === 'Escape' && isActive) {
          e.preventDefault();
          if (isPaused) pauseTimer(); // Resume first or just stop? 
          handleStopIntent();
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isActive, isPaused, authVisible, summaryVisible, clientId]);

  const handleToggle = () => {
    if (clientId && !summaryVisible) {
      if (isActive) {
        if (isPaused) {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          pauseTimer(); // Resume
        } else {
          // In Phase 6, pausing is free if under limit, but check shields if over?
          // Actually, pauseTimer handles logic in store.
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          pauseTimer();
        }
      } else {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        startTimer(clientId);
      }
    }
  };

  const handleStopIntent = () => {
    if (Platform.OS === 'web') {
      setConfirmStop(true);
    } else {
      performStop();
    }
  };

  const performStop = async () => {
    setLastSummaryData({ elapsed, points: useTimerStore.getState().points });
    await stopTimer();
    setConfirmStop(false);
    setSummaryVisible(true);
  };

  const handleSaveSession = async (tag: string) => {
    // Note: stopTimer already ran, we might need to update the last session
    // For now, let's just close summary. In a real app we'd update the DB record.
    setSummaryVisible(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const isMomentumReached = elapsed >= 300;

  useEffect(() => {
    if (isMomentumReached && isActive && elapsed === 300) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  }, [isMomentumReached, isActive, elapsed]);

  const pauseLimit = (elapsed < 1500) ? 60 : 600;
  const remainingPauseTime = pauseStartTime ? Math.max(0, pauseLimit - Math.floor((Date.now() - pauseStartTime) / 1000)) : pauseLimit;

  return (
    <View 
      style={[styles.container, isMomentumReached && styles.containerReached]}
      onStartShouldSetResponder={() => {
        useTimerStore.getState().registerInteraction();
        return false; // Don't block children
      }}
    >
      <View style={styles.persistentHeader}>
        <View>
          <Text style={styles.userNameText}>{user?.email?.split('@')[0] || anonName}</Text>
          <Text style={styles.totalPointsHeader}>✦ {totalPoints} PTS</Text>
        </View>
        <TouchableOpacity 
          onPress={toggleTestMode}
          style={{ marginLeft: 10, opacity: 0.3 }}
        >
          <Text style={{ color: 'white', fontSize: 10 }}>🧪 {testMode ? 'ON' : 'OFF'}</Text>
        </TouchableOpacity>
      </View>

      {showWelcome && (
        <Animated.View entering={FadeInDown} exiting={FadeOutUp} style={styles.welcomeBanner}>
          <Text style={styles.welcomeText}>¡Hola!</Text>
        </Animated.View>
      )}

      {!isActive && (
        <Animated.View entering={FadeIn.delay(200)} style={styles.idleHeader}>
          <Text style={styles.totalPointsValue}>{totalPoints}</Text>
          <Text style={styles.totalPointsLabel}>PUNTOS TOTALES</Text>
        </Animated.View>
      )}
      
      {isMomentumReached && isActive && (
        <View style={styles.momentumPulse}>
          <Text style={styles.momentumPulseText}>MOMENTUM ACTIVADO</Text>
        </View>
      )}
      <AuthModal visible={authVisible} onClose={() => setAuthVisible(false)} />
      <PaywallModal visible={paywallVisible} onClose={() => setPaywallVisible(false)} />

      <View style={styles.timerWrapper} {...panResponder.panHandlers}>
        <AnimatedTouchableOpacity 
          style={[styles.button, isActive && styles.buttonActive, animatedButtonStyle, isPaused && styles.buttonPaused]} 
          onPress={handleToggle}
          onLongPress={handleStopIntent}
          delayLongPress={1000}
          activeOpacity={0.8}
        >
          <Text style={styles.timerText}>{formatTime(elapsed)}</Text>
          {isActive && (
            <View style={styles.pointsStatus}>
              <Text style={styles.pendingPointsText}>
                🔒 {points} / 25
              </Text>
              {useTimerStore.getState().bankedPoints > 0 && (
                <Text style={styles.bankedPointsText}>
                  Banked: {useTimerStore.getState().bankedPoints}
                </Text>
              )}
            </View>
          )}
          <Text style={[styles.buttonLabel, isGhosting && styles.buttonLabelGhost]}>
            {isGhosting ? 'GHOST MODE' : (isActive ? (isPaused ? 'PAUSADO' : (isMomentumReached ? 'MOMENTUM' : 'ENFOQUE')) : 'INICIAR')}
          </Text>
          {isGhosting && (
            <Text style={styles.cooldownText}>
              Penalización: {Math.max(0, Math.ceil((useTimerStore.getState().cooldownExpiry! - Date.now()) / 1000))}s
            </Text>
          )}
          {isActive && !isPaused && (
            <Text style={styles.longPressHint}>Mantén para finalizar</Text>
          )}
        </AnimatedTouchableOpacity>
        
          {isActive && (
            <View style={[styles.shieldIndicator, shieldCharges === 0 && { opacity: 0.2 }]}>
              <Text style={styles.shieldIndicatorText}>🛡️ {shieldCharges}</Text>
            </View>
          )}
      </View>

      {isMomentumReached && !isActive && (
        <Text style={styles.congratsText}>¡Momentum alcanzado!</Text>
      )}

      <View style={styles.bottomBar}>
        <TouchableOpacity 
          style={styles.barButton} 
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.push('/history');
          }}
        >
          <Text style={styles.barIcon}>📊</Text>
          <Text style={styles.barLabel}>Historial</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.barButton, styles.barButtonMain]} 
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.push('/lobby');
          }}
        >
          <View style={styles.presenceBadge}>
            <Text style={styles.presenceBadgeText}>{presenceCount}</Text>
          </View>
          <Text style={styles.barIcon}>🤝</Text>
          <Text style={styles.barLabel}>Lobby</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.barButton} 
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            user ? signOut() : setAuthVisible(true);
          }}
        >
          <Text style={styles.barIcon}>👤</Text>
          <Text style={styles.barLabel}>{user ? 'Perfil' : 'Entrar'}</Text>
        </TouchableOpacity>
      </View>

      <PauseOverlay 
        visible={isPaused && !confirmStop} 
        onResume={pauseTimer} 
        onStop={handleStopIntent}
        elapsed={elapsed}
        points={points}
        bankedPoints={bankedPoints}
        shields={shieldCharges}
        fails={sessionFails}
        remainingPauseTime={remainingPauseTime}
      />

      <SessionSummary 
        visible={summaryVisible}
        onSave={handleSaveSession}
        elapsed={lastSummaryData.elapsed}
        points={lastSummaryData.points}
      />

      <Modal visible={confirmStop} transparent animationType="fade">
        <BlurView intensity={90} tint="dark" style={styles.confirmOverlay}>
          <Text style={styles.confirmTitle}>¿Finalizar sesión?</Text>
          <View style={styles.confirmButtons}>
            <TouchableOpacity style={styles.confirmButtonCancel} onPress={() => setConfirmStop(false)}>
              <Text style={styles.confirmButtonText}>CANCELAR</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.confirmButtonEnd} onPress={performStop}>
              <Text style={styles.confirmButtonTextEnd}>FINALIZAR</Text>
            </TouchableOpacity>
          </View>
        </BlurView>
      </Modal>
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
  welcomeBanner: {
    position: 'absolute',
    top: 110,
    backgroundColor: 'rgba(74, 222, 128, 0.1)',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(74, 222, 128, 0.2)',
    zIndex: 10,
  },
  welcomeText: {
    color: '#4ade80',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  presenceText: {
    color: '#aaa',
    fontSize: 14,
    fontWeight: '600',
  },
  profileButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  profileText: {
    color: '#aaa',
    fontSize: 14,
    fontWeight: '600',
  },
  historyButton: {
    position: 'absolute',
    top: 60,
    left: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  historyText: {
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
    backgroundColor: '#000',
  },
  pointsStatus: {
    alignItems: 'center',
    marginTop: 10,
  },
  pendingPointsText: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
  },
  bankedPointsText: {
    color: '#4CAF50',
    fontSize: 14,
    opacity: 0.8,
  },
  timerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerText: {
    color: '#fff',
    fontSize: 84,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
    letterSpacing: -2,
  },
  idleHeader: {
    alignItems: 'center',
    marginTop: 40,
  },
  totalPointsValue: {
    color: '#fff',
    fontSize: 48,
    fontWeight: '900',
    letterSpacing: -1,
  },
  totalPointsLabel: {
    color: '#666',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
    marginTop: 4,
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
  },
  timerWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldIndicator: {
    position: 'absolute',
    bottom: -40,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
  },
  shieldIndicatorText: {
    color: '#3b82f6',
    fontSize: 14,
    fontWeight: '800',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    backgroundColor: 'rgba(10, 10, 10, 0.9)',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: '#1a1a1a',
  },
  barButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 80,
  },
  barButtonMain: {
    marginTop: -20,
  },
  barIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  barLabel: {
    color: '#666',
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  presenceBadge: {
    position: 'absolute',
    top: -5,
    right: 15,
    backgroundColor: '#4ade80',
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
    borderWidth: 2,
    borderColor: '#000',
  },
  presenceBadgeText: {
    color: '#000',
    fontSize: 10,
    fontWeight: '900',
  },
  momentumPulse: {
    position: 'absolute',
    top: 150,
    backgroundColor: 'rgba(251, 191, 36, 0.1)',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.3)',
  },
  momentumPulseText: {
    color: '#fbbf24',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 2,
  },
  statsOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    zIndex: 100,
  },
  statsContent: {
    height: '40%',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 30,
    alignItems: 'center',
    overflow: 'hidden',
  },
  statsTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 30,
    letterSpacing: -0.5,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 40,
  },
  statItem: {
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
    fontWeight: '700',
    marginTop: 5,
  },
  statsClose: {
    color: '#4ade80',
    fontSize: 12,
    fontWeight: '600',
    opacity: 0.8,
  },
  totalPointsHeader: {
    color: '#aaa',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  persistentHeader: {
    position: 'absolute',
    top: 60,
    alignItems: 'center',
    width: '100%',
    zIndex: 5,
  },
  userNameText: {
    color: '#666',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  buttonPaused: {
    borderColor: '#3b82f6',
    borderStyle: 'dashed',
  },
  longPressHint: {
    color: '#444',
    fontSize: 10,
    fontWeight: '700',
    marginTop: 5,
    textTransform: 'uppercase',
  },
  confirmOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  confirmTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 40,
  },
  confirmButtons: {
    flexDirection: 'row',
    gap: 20,
  },
  confirmButtonCancel: {
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#333',
  },
  confirmButtonEnd: {
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    backgroundColor: '#ff4444',
  },
  confirmButtonText: {
    color: '#aaa',
    fontWeight: '800',
  },
  confirmButtonTextEnd: {
    color: '#fff',
    fontWeight: '900',
  },
  buttonLabelGhost: {
    color: '#888',
  },
  cooldownText: {
    color: '#ff4444',
    fontSize: 10,
    fontWeight: '800',
    marginTop: 4,
  },
});
