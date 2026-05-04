import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, { FadeInUp, FadeInDown } from 'react-native-reanimated';

interface SessionSummaryProps {
  visible: boolean;
  onSave: (tag: string) => void;
  elapsed: number;
  points: number;
}

export const SessionSummary = ({ visible, onSave, elapsed, points }: SessionSummaryProps) => {
  const [tag, setTag] = useState('');

  if (!visible) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Animated.View 
      entering={FadeInUp.duration(500)} 
      style={StyleSheet.absoluteFill}
    >
      <BlurView intensity={95} tint="dark" style={styles.container}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.content}
        >
          <Animated.View entering={FadeInDown.delay(200)}>
            <Text style={styles.title}>Sesión Completada</Text>
            <Text style={styles.subtitle}>¡Buen trabajo manteniendo el foco!</Text>
          </Animated.View>

          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{formatTime(elapsed)}</Text>
              <Text style={styles.statLabel}>ENFOQUE</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>✦ {points}</Text>
              <Text style={styles.statLabel}>GANADOS</Text>
            </View>
          </View>

          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>¿En qué trabajaste?</Text>
            <TextInput
              style={styles.input}
              placeholder="Ej: Programando, Lectura, etc."
              placeholderTextColor="#444"
              value={tag}
              onChangeText={setTag}
              autoFocus
            />
          </View>

          <TouchableOpacity 
            style={styles.saveButton} 
            onPress={() => onSave(tag)}
            activeOpacity={0.8}
          >
            <Text style={styles.saveButtonText}>GUARDAR Y CERRAR</Text>
          </TouchableOpacity>
        </KeyboardAvoidingView>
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
    fontSize: 28,
    fontWeight: '900',
    textAlign: 'center',
  },
  subtitle: {
    color: '#4ade80',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 10,
    textAlign: 'center',
    opacity: 0.8,
  },
  statsGrid: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 20,
    padding: 25,
    marginTop: 40,
    width: '100%',
    justifyContent: 'space-around',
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
    fontWeight: '800',
    marginTop: 5,
  },
  inputWrapper: {
    width: '100%',
    marginTop: 40,
  },
  inputLabel: {
    color: '#666',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  input: {
    width: '100%',
    height: 60,
    backgroundColor: '#111',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#222',
    color: '#fff',
    paddingHorizontal: 20,
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    width: '100%',
    height: 60,
    backgroundColor: '#4ade80',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  saveButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 1,
  }
});
