import React, { useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Platform, PanResponder } from 'react-native';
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
  FadeOutUp
} from 'react-native-reanimated';

import { AuthModal } from '../src/components/AuthModal';
import { PaywallModal } from '../src/components/PaywallModal';
import { useAuth } from '../src/hooks/useAuth';
import { usePaywall } from '../src/hooks/usePaywall';

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

export default function TimerScreen() {
  const router = useRouter();
  const { signOut } = useAuth();
  const { shouldShowPaywall } = usePaywall();
  const [authVisible, setAuthVisible] = React.useState(false);
  const [paywallVisible, setPaywallVisible] = React.useState(false);
  const [showStats, setShowStats] = React.useState(false);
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
  const { elapsed, isActive, isGhosting, startTimer, stopTimer, tick, syncSession } = useTimerStore();
  const { clientId, anonName, user, initialize: initAuth } = useAuthStore();
  const { total: presenceCount } = usePresence();
  const [showWelcome, setShowWelcome] = React.useState(false);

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

  const animatedButtonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: withTiming(isGhosting ? 0.3 : 1),
    shadowOpacity: withTiming(isActive ? 0.5 : 0),
    shadowRadius: withTiming(isActive ? 20 : 0),
    shadowColor: interpolateColor(
      elapsed,
      [0, 300],
      ['#4ade80', '#fbbf24'] // Green to Gold
    ),
    borderColor: interpolateColor(
      elapsed,
      [0, 300],
      ['#4ade80', '#fbbf24']
    )
  }));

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
      if (isActive) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        stopTimer();
      } else {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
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

  useEffect(() => {
    if (isMomentumReached && isActive && elapsed === 300) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  }, [isMomentumReached, isActive, elapsed]);

  return (
    <View 
      style={[styles.container, isMomentumReached && styles.containerReached]}
      onStartShouldSetResponder={() => {
        useTimerStore.getState().registerInteraction();
        return false; // Don't block children
      }}
    >
      {showWelcome && (
        <Animated.View entering={FadeInDown} exiting={FadeOutUp} style={styles.welcomeBanner}>
          <Text style={styles.welcomeText}>Hola, {anonName}</Text>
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
          style={[styles.button, isActive && styles.buttonActive, animatedButtonStyle]} 
          onPress={handleToggle}
          activeOpacity={0.8}
        >
          <Text style={styles.timerText}>{formatTime(elapsed)}</Text>
          <Text style={styles.buttonLabel}>
            {isActive ? (isMomentumReached ? 'MOMENTUM' : 'ENFOQUE') : 'INICIAR'}
          </Text>
        </AnimatedTouchableOpacity>
        
        {isActive && (
          <View style={[styles.shieldIndicator, useTimerStore.getState().shieldCharges === 0 && { opacity: 0.2 }]}>
            <Text style={styles.shieldIndicatorText}>🛡️ {useTimerStore.getState().shieldCharges}</Text>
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

      {showStats && (
        <TouchableOpacity 
          activeOpacity={1} 
          style={styles.statsOverlay} 
          onPress={() => setShowStats(false)}
        >
          <BlurView intensity={80} tint="dark" style={styles.statsContent}>
            <Text style={styles.statsTitle}>Sesión Actual</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{Math.floor(elapsed / 60)}m</Text>
                <Text style={styles.statLabel}>TIEMPO</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>✦ {useTimerStore.getState().points}</Text>
                <Text style={styles.statLabel}>PUNTOS</Text>
              </View>
            </View>
            <Text style={styles.statsClose}>Toca para cerrar</Text>
          </BlurView>
        </TouchableOpacity>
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
  }
});
