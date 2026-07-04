// screens/RulesScreen.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

const RulesScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>🎯 How to Play</Text>
        
        <View style={styles.ruleSection}>
          <Text style={styles.ruleTitle}>1. Game Objective</Text>
          <Text style={styles.ruleText}>
            Be the first player to reach position 100 on the board.
          </Text>
        </View>

        <View style={styles.ruleSection}>
          <Text style={styles.ruleTitle}>2. Game Setup</Text>
          <Text style={styles.ruleText}>
            • Two players take turns rolling the dice{'\n'}
            • Each player starts at position 1{'\n'}
            • Players move their token according to dice roll
          </Text>
        </View>

        <View style={styles.ruleSection}>
          <Text style={styles.ruleTitle}>3. Ladders 🪜</Text>
          <Text style={styles.ruleText}>
            Landing on a ladder's bottom takes you up to its top, advancing you forward in the game.
          </Text>
        </View>

        <View style={styles.ruleSection}>
          <Text style={styles.ruleTitle}>4. Snakes 🐍</Text>
          <Text style={styles.ruleText}>
            Landing on a snake's head sends you down to its tail, moving you backward.
          </Text>
        </View>

        <View style={styles.ruleSection}>
          <Text style={styles.ruleTitle}>5. Winning</Text>
          <Text style={styles.ruleText}>
            To win, you must land exactly on position 100. If your dice roll would take you beyond 100, you don't move.
          </Text>
        </View>

        <View style={styles.ruleSection}>
          <Text style={styles.ruleTitle}>6. Special Features</Text>
          <Text style={styles.ruleText}>
            • Random board generation every game{'\n'}
            • Winning streaks tracked{'\n'}
            • Game history saved{'\n'}
            • Beautiful animations
          </Text>
        </View>

        <View style={styles.tipContainer}>
          <Text style={styles.tipTitle}>💡 Pro Tip</Text>
          <Text style={styles.tipText}>
            Pay attention to the board layout! Knowing where snakes and ladders are located can help you strategize your moves.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  card: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#4ecdc4',
  },
  ruleSection: {
    marginBottom: 20,
  },
  ruleTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  ruleText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
  },
  tipContainer: {
    backgroundColor: '#fff9e6',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#ffd93d',
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffb703',
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});

export default RulesScreen;