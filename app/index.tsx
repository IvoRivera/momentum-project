import React, { useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';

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
      <TouchableOpacity 
        style={styles.presenceContainer} 
        onPress={() => router.push('/lobby')}
      >
        <Text style={styles.presenceText}>● {presenceCount} {presenceCount === 1 ? 'persona enfocada' : 'personas enfocadas'}</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.historyButton} 
        onPress={() => router.push('/history')}
      >
        <Text style={styles.historyText}>Historial</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.profileButton} 
        onPress={() => user ? signOut() : setAuthVisible(true)}
      >
        <Text style={styles.profileText}>{user ? `${user.email?.split('@')[0]}` : 'Entrar'}</Text>
      </TouchableOpacity>

      <AuthModal visible={authVisible} onClose={() => setAuthVisible(false)} />
      <PaywallModal visible={paywallVisible} onClose={() => setPaywallVisible(false)} />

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
  }
});
