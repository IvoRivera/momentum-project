import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Modal } from 'react-native';
import { BlurView } from 'expo-blur';
import { useAuthStore } from '../store/authStore';

interface PaywallModalProps {
  visible: boolean;
  onClose: () => void;
}

export const PaywallModal = ({ visible, onClose }: PaywallModalProps) => {
  const { setPremium } = useAuthStore();

  const handleUpgrade = () => {
    setPremium(true);
    onClose();
  };

  return (
    <Modal visible={visible} animationType="fade" transparent>
      <BlurView intensity={90} tint="dark" style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.emoji}>🚀</Text>
          <Text style={styles.title}>Llega más lejos</Text>
          <Text style={styles.subtitle}>Has alcanzado el límite de tu versión gratuita. Desbloquea todo el potencial de Momentum.</Text>

          <View style={styles.features}>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>✓</Text>
              <Text style={styles.featureText}>Historial ilimitado de sesiones</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>✓</Text>
              <Text style={styles.featureText}>Estadísticas avanzadas de enfoque</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>✓</Text>
              <Text style={styles.featureText}>Salas de Body Doubling privadas</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.upgradeButton} onPress={handleUpgrade}>
            <Text style={styles.upgradeText}>Obtener Momentum Premium</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.laterButton} onPress={onClose}>
            <Text style={styles.laterText}>Quizás luego</Text>
          </TouchableOpacity>
        </View>
      </BlurView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '85%',
    backgroundColor: '#111',
    borderRadius: 30,
    padding: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333',
  },
  emoji: {
    fontSize: 48,
    marginBottom: 20,
  },
  title: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    color: '#aaa',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 20,
  },
  features: {
    width: '100%',
    marginBottom: 30,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureIcon: {
    color: '#4ade80',
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 10,
  },
  featureText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  upgradeButton: {
    backgroundColor: '#fbbf24', // Gold for premium
    width: '100%',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 15,
  },
  upgradeText: {
    color: '#000',
    fontWeight: '800',
    fontSize: 16,
  },
  laterButton: {
    padding: 10,
  },
  laterText: {
    color: '#666',
    fontWeight: '600',
    fontSize: 14,
  }
});
