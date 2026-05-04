import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { supabase } from '../src/lib/supabase';
import { useAuthStore } from '../src/store/authStore';
import { useTimerStore } from '../src/store/timerStore';
import { BlurView } from 'expo-blur';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function HistoryScreen() {
  const router = useRouter();
  const { clientId, user } = useAuthStore();
  const { totalPoints } = useTimerStore();
  const [sessions, setSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, [clientId, user]);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      let query = supabase
        .from('sessions')
        .select('*')
        .order('started_at', { ascending: false });

      if (user) {
        query = query.eq('user_id', user.id);
      } else if (clientId) {
        query = query.eq('client_id', clientId);
      }

      const { data, error } = await query.limit(50);
      if (!error) setSessions(data || []);
    } finally {
      setLoading(false);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <View>
          <Text style={styles.title}>Tu Momentum</Text>
          <View style={styles.statRow}>
            <Text style={styles.subtitle}>{sessions.length} sesiones</Text>
            <View style={styles.pointsBadge}>
              <Text style={styles.pointsTotal}>✦ {totalPoints}</Text>
            </View>
          </View>
        </View>
      </View>

      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator color="#4ade80" />
        </View>
      ) : (
        <FlatList
          data={sessions}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <Animated.View 
              entering={FadeInDown.delay(index * 50).duration(400)}
              style={styles.cardWrapper}
            >
              <BlurView intensity={20} tint="dark" style={styles.card}>
                <View style={styles.info}>
                  <Text style={styles.dateText}>{formatDate(item.started_at)}</Text>
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{item.status.toUpperCase()}</Text>
                  </View>
                </View>
                <View style={styles.metrics}>
                  <Text style={styles.durationText}>{formatDuration(item.duration_seconds || 0)}</Text>
                </View>
              </BlurView>
            </Animated.View>
          )}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No hay sesiones aún. ¡Empieza a enfocar!</Text>
          }
        />
      )}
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
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  backText: {
    color: '#fff',
    fontSize: 24,
    marginTop: -4,
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -1,
  },
  subtitle: {
    color: '#666',
    fontSize: 14,
    marginRight: 10,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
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
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  list: {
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
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    justifyContent: 'space-between',
  },
  info: {
    flex: 1,
  },
  dateText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  badge: {
    backgroundColor: '#111',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#222',
  },
  badgeText: {
    color: '#4ade80',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  metrics: {
    alignItems: 'flex-end',
  },
  durationText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  emptyText: {
    color: '#444',
    textAlign: 'center',
    marginTop: 100,
    fontSize: 16,
  }
});
