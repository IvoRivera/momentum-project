import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { usePresence } from '../src/hooks/usePresence';
import { logEvent } from '../src/lib/telemetry';
import { useAuthStore } from '../src/store/authStore';

export default function LobbyScreen() {
  const router = useRouter();
  const { focusers, total } = usePresence();
  const { clientId } = useAuthStore();

  React.useEffect(() => {
    if (clientId) logEvent(clientId, 'lobby_view');
  }, [clientId]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Lobby Global</Text>
      </View>

      <Text style={styles.subtitle}>{total} Focusers activos ahora</Text>

      <FlatList
        data={focusers}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.focuserCard}>
            <View style={styles.avatarPlaceholder} />
            <View style={{ flex: 1 }}>
              <Text style={styles.focuserName}>{item.name}</Text>
              <Text style={styles.focuserStatus}>Enfocado en Momentum</Text>
            </View>
            <Text style={styles.timerDisplay}>
              {item.elapsed ? `${Math.floor(item.elapsed / 60)}:${(item.elapsed % 60).toString().padStart(2, '0')}` : '0:00'}
            </Text>
          </View>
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
    marginBottom: 20,
  },
  backButton: {
    color: '#fff',
    fontSize: 24,
    marginRight: 15,
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
  },
  subtitle: {
    color: '#4ade80',
    paddingHorizontal: 20,
    fontSize: 16,
    marginBottom: 30,
  },
  listContent: {
    paddingHorizontal: 20,
  },
  focuserCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#333',
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#333',
    marginRight: 15,
  },
  focuserName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  focuserStatus: {
    color: '#666',
    fontSize: 12,
  },
  timerDisplay: {
    color: '#4ade80',
    fontSize: 18,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  }
});
