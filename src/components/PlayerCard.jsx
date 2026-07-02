import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const PLAYER_COLORS = {
  RED: '#E53935',
  GREEN: '#43A047',
  YELLOW: '#FDD835',
  BLUE: '#1E88E5',
};

export default function PlayerCard({ player, isActive, completed = 0 }) {
  const color = PLAYER_COLORS[player];
  const isWinner = completed === 4;

  return (
    <View style={[
      styles.card,
      isActive && styles.activeCard,
      isWinner && styles.winnerCard,
    ]}>
      <View style={[styles.colorBar, { backgroundColor: color }]} />
      <Text style={[
        styles.playerName,
        isActive && styles.activeText,
        isWinner && styles.winnerText,
      ]}>
        {player}
        {isWinner && ' 👑'}
      </Text>
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill,
              { 
                width: `${(completed / 4) * 100}%`,
                backgroundColor: color,
              }
            ]} 
          />
        </View>
        <Text style={styles.completedText}>{completed}/4</Text>
      </View>
      {isActive && !isWinner && <View style={styles.activeIndicator} />}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    minWidth: 80,
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    position: 'relative',
  },
  activeCard: {
    borderColor: '#FFD700',
    transform: [{ scale: 1.05 }],
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  winnerCard: {
    borderColor: '#FFD700',
    backgroundColor: '#FFF9C4',
    transform: [{ scale: 1.05 }],
  },
  colorBar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginBottom: 5,
  },
  playerName: {
    fontWeight: 'bold',
    fontSize: 12,
    color: '#333',
  },
  activeText: {
    color: '#FFD700',
  },
  winnerText: {
    color: '#FFD700',
    fontSize: 14,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    width: '100%',
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    marginRight: 4,
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  completedText: {
    fontSize: 10,
    color: '#666',
    minWidth: 20,
    textAlign: 'right',
  },
  activeIndicator: {
    position: 'absolute',
    top: -5,
    right: -5,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: '#fff',
  },
});