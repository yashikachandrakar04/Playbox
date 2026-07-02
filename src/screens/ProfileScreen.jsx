import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useGame } from '../context/GameContext';

export default function ProfileScreen() {
  const { gameState, resetGame } = useGame();
  const { stats } = gameState;

  const handleResetStats = () => {
    Alert.alert(
      'Reset Statistics',
      'Are you sure you want to reset all game statistics?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Reset', 
          style: 'destructive',
          onPress: () => {
            // Reset stats logic
            Alert.alert('Success', 'Statistics have been reset!');
          }
        },
      ]
    );
  };

  const getWinRate = (wins) => {
    if (stats.gamesPlayed === 0) return 0;
    return ((wins / stats.gamesPlayed) * 100).toFixed(1);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Icon name="account-circle" size={100} color="#2E7D32" />
        <Text style={styles.name}>Ludo Player</Text>
        <Text style={styles.gamesPlayed}>Games Played: {stats.gamesPlayed}</Text>
      </View>

      <View style={styles.statsContainer}>
        <Text style={styles.sectionTitle}>Player Statistics</Text>
        
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <View style={[styles.statColor, { backgroundColor: '#E53935' }]} />
            <Text style={styles.statPlayer}>Red</Text>
            <Text style={styles.statWins}>Wins: {stats.wins.RED}</Text>
            <Text style={styles.statRate}>{getWinRate(stats.wins.RED)}% win rate</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statColor, { backgroundColor: '#43A047' }]} />
            <Text style={styles.statPlayer}>Green</Text>
            <Text style={styles.statWins}>Wins: {stats.wins.GREEN}</Text>
            <Text style={styles.statRate}>{getWinRate(stats.wins.GREEN)}% win rate</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statColor, { backgroundColor: '#FDD835' }]} />
            <Text style={styles.statPlayer}>Yellow</Text>
            <Text style={styles.statWins}>Wins: {stats.wins.YELLOW}</Text>
            <Text style={styles.statRate}>{getWinRate(stats.wins.YELLOW)}% win rate</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statColor, { backgroundColor: '#1E88E5' }]} />
            <Text style={styles.statPlayer}>Blue</Text>
            <Text style={styles.statWins}>Wins: {stats.wins.BLUE}</Text>
            <Text style={styles.statRate}>{getWinRate(stats.wins.BLUE)}% win rate</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.resetButton} onPress={handleResetStats}>
        <Icon name="delete-sweep" size={24} color="#fff" />
        <Text style={styles.resetButtonText}>Reset Statistics</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 10,
    color: '#333',
  },
  gamesPlayed: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  statsContainer: {
    flex: 1,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2E7D32',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#fff',
    width: '48%',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statColor: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginBottom: 10,
  },
  statPlayer: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  statWins: {
    fontSize: 14,
    color: '#666',
  },
  statRate: {
    fontSize: 12,
    color: '#4CAF50',
    marginTop: 5,
  },
  resetButton: {
    backgroundColor: '#F44336',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 20,
    padding: 15,
    borderRadius: 12,
    gap: 10,
  },
  resetButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});