import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function HowToPlayScreen({ navigation }) {
  const rules = [
    {
      title: '🎲 Game Objective',
      description: 'Be the first player to move all 4 of your pieces from your home to the center (goal).',
    },
    {
      title: '🎯 How to Start',
      description: 'You must roll a 6 to bring a piece out of your home area.',
    },
    {
      title: '🔄 Moving Pieces',
      description: 'Roll the dice and move your piece forward by the number shown. You get an extra turn if you roll a 6.',
    },
    {
      title: '⚔️ Killing Pieces',
      description: 'Landing on an opponent\'s piece sends it back to their home. You get an extra turn for killing!',
    },
    {
      title: '⭐ Safe Spots',
      description: 'Star-marked positions are safe - you cannot be killed there.',
    },
    {
      title: '🏆 Winning',
      description: 'Get all 4 pieces to the center to win the game!',
    },
    {
      title: '⚠️ Penalty',
      description: 'Rolling three 6s in a row makes you lose your turn.',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>How to Play Ludo</Text>
        <Text style={styles.subtitle}>Master the classic board game</Text>
      </View>

      {rules.map((rule, index) => (
        <View key={index} style={styles.ruleCard}>
          <Text style={styles.ruleTitle}>{rule.title}</Text>
          <Text style={styles.ruleDescription}>{rule.description}</Text>
        </View>
      ))}

      <View style={styles.tipsContainer}>
        <Text style={styles.tipsTitle}>💡 Pro Tips</Text>
        <Text style={styles.tip}>• Try to keep pieces on safe spots when possible</Text>
        <Text style={styles.tip}>• Rolling a 6 is valuable - use it wisely</Text>
        <Text style={styles.tip}>• Block opponents by occupying key positions</Text>
        <Text style={styles.tip}>• Don't leave pieces vulnerable to being killed</Text>
      </View>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Icon name="arrow-back" size={24} color="#fff" />
        <Text style={styles.backButtonText}>Back to Menu</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#2E7D32',
    padding: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
  },
  ruleCard: {
    backgroundColor: '#fff',
    margin: 16,
    marginBottom: 8,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  ruleTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 10,
  },
  ruleDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  tipsContainer: {
    backgroundColor: '#FFF9C4',
    margin: 16,
    padding: 20,
    borderRadius: 12,
  },
  tipsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#F57F17',
    marginBottom: 15,
  },
  tip: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
    paddingLeft: 10,
  },
  backButton: {
    backgroundColor: '#4CAF50',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 16,
    marginBottom: 30,
    padding: 15,
    borderRadius: 12,
    gap: 10,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});