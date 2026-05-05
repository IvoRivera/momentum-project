import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { usePresence } from '../src/hooks/usePresence';
import { logEvent } from '../src/lib/telemetry';
import { useAuthStore } from '../src/store/authStore';
import { useTimerStore } from '../src/store/timerStore';
import { BlurView } from 'expo-blur';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function LobbyScreen() {
  const router = useRouter();
  const { focusers, total } = usePresence();
  const { clientId } = useAuthStore();
  const { totalPoints, shieldCharges, level, totalXp, isGated } = useTimerStore();

  const { roomId } = useTimerStore();

  React.useEffect(() => {
    if (clientId) logEvent(clientId, 'lobby_view', { roomId });
  }, [clientId, roomId]);

  // Squad logic: Max 5
  const squadFocusers = focusers.slice(0, 5);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButtonContainer}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{roomId ? 'Mi Squad' : 'Lobby Global'}</Text>
          <Text style={styles.subtitle}>{roomId ? 'Enfoque en equipo' : `${total} Focusers activos`}</Text>
        </View>
        <View style={styles.headerStats}>
          <View style={styles.pointsBadge}>
            <Text style={styles.pointsTotal}>✦ {totalPoints}</Text>
          </View>
          <View style={[styles.shieldBadge, shieldCharges === 0 && { opacity: 0.3 }]}>
            <Text style={styles.shieldText}>🛡️ {shieldCharges}</Text>
          </View>
          <View style={[styles.levelBadge, isGated && styles.gatedBadge]}>
            <Text style={styles.levelText}>LV {level}{isGated ? ' 🔒' : ''}</Text>
          </View>
        </View>
      </View>

      <FlatList
        data={squadFocusers}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <Animated.View 
            entering={FadeInDown.delay(index * 100).duration(500)}
            style={[styles.cardWrapper, item.id === clientId && styles.selfCardWrapper]}
          >
            <BlurView intensity={20} tint="dark" style={styles.focuserCard}>
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarInitial}>{item.name?.[0] || '?'}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.focuserName}>{item.name}</Text>
                <View style={styles.statusBadge}>
                  <View style={[styles.statusDot, { backgroundColor: (item.elapsed ?? 0) > 300 ? '#fbbf24' : '#4ade80' }]} />
                  <Text style={styles.focuserStatus}>
                    {(item.elapsed ?? 0) > 300 ? 'MOMENTUM' : 'ENFOQUE'}
                  </Text>
                </View>
              </View>
              <View style={styles.timerContainer}>
                <Text style={styles.timerDisplay}>
                  {item.elapsed ? `${Math.floor(item.elapsed / 60)}:${(item.elapsed % 60).toString().padStart(2, '0')}` : '0:00'}
                </Text>
              </View>
            </BlurView>
          </Animated.View>
        )}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  backButtonContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  backButton: {
    color: '#fff',
    fontSize: 24,
    marginTop: -4,
  },
  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    color: '#666',
    fontSize: 14,
    fontWeight: '500',
  },
  headerStats: {
    alignItems: 'flex-end',
    gap: 4,
  },
  pointsBadge: {
    backgroundColor: 'rgba(74, 222, 128, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(74, 222, 128, 0.2)',
  },
  pointsTotal: {
    color: '#4ade80',
    fontSize: 12,
    fontWeight: '800',
  },
  shieldBadge: {
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
  },
  shieldText: {
    color: '#3b82f6',
    fontSize: 12,
    fontWeight: '800',
  },
  levelBadge: {
    backgroundColor: 'rgba(168, 85, 247, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.2)',
  },
  gatedBadge: {
    borderColor: '#ef4444',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
  },
  levelText: {
    color: '#a855f7',
    fontSize: 12,
    fontWeight: '800',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  cardWrapper: {
    marginBottom: 12,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#1a1a1a',
  },
  selfCardWrapper: {
    borderColor: '#4ade80',
    boxShadow: '0px 0px 10px rgba(74, 222, 128, 0.5)',
    elevation: 5,
  },
  focuserCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  avatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#1a1a1a',
    marginRight: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333',
  },
  avatarInitial: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  focuserName: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 4,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#222',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  focuserStatus: {
    color: '#999',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  timerContainer: {
    backgroundColor: '#000',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#222',
  },
  timerDisplay: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
    letterSpacing: -0.5,
  }
});
