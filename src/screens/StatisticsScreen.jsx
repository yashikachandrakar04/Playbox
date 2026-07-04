// screens/StatisticsScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const StatisticsScreen = () => {
  const [stats, setStats] = useState({
    totalGames: 0,
    player1Wins: 0,
    player2Wins: 0,
    currentStreak: 0,
    maxStreak: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const savedStats = await AsyncStorage.getItem('snakeLadderStats');
      if (savedStats) {
        setStats(JSON.parse(savedStats));
      }
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const getWinRate = () => {
    if (stats.totalGames === 0) return { p1: 0, p2: 0 };
    return {
      p1: ((stats.player1Wins / stats.totalGames) * 100).toFixed(1),
      p2: ((stats.player2Wins / stats.totalGames) * 100).toFixed(1),
    };
  };

  const winRate = getWinRate();

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4ecdc4" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Game Statistics</Text>
      </View>

      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{stats.totalGames}</Text>
          <Text style={styles.statLabel}>Total Games</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={[styles.statValue, { color: '#FF6B6B' }]}>{stats.player1Wins}</Text>
          <Text style={styles.statLabel}>Player 1 Wins</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={[styles.statValue, { color: '#4ECDC4' }]}>{stats.player2Wins}</Text>
          <Text style={styles.statLabel}>Player 2 Wins</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statValue}>{winRate.p1}%</Text>
          <Text style={styles.statLabel}>Player 1 Win Rate</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statValue}>{winRate.p2}%</Text>
          <Text style={styles.statLabel}>Player 2 Win Rate</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statValue}>
            {stats.currentStreak > 0 ? `P${stats.currentStreak}` : 'None'}
          </Text>
          <Text style={styles.statLabel}>Current Streak</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statValue}>
            {stats.maxStreak > 0 ? `P${stats.maxStreak}` : 'None'}
          </Text>
          <Text style={styles.statLabel}>Max Streak</Text>
        </View>
      </View>

      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Win Distribution</Text>
        <View style={styles.barContainer}>
          <View style={styles.barWrapper}>
            <Text style={styles.barLabel}>Player 1</Text>
            <View style={styles.barBackground}>
              <View 
                style={[
                  styles.barFill, 
                  { 
                    width: `${winRate.p1}%`,
                    backgroundColor: '#FF6B6B'
                  }
                ]} 
              />
            </View>
            <Text style={styles.barPercentage}>{winRate.p1}%</Text>
          </View>
          <View style={styles.barWrapper}>
            <Text style={styles.barLabel}>Player 2</Text>
            <View style={styles.barBackground}>
              <View 
                style={[
                  styles.barFill, 
                  { 
                    width: `${winRate.p2}%`,
                    backgroundColor: '#4ECDC4'
                  }
                ]} 
              />
            </View>
            <Text style={styles.barPercentage}>{winRate.p2}%</Text>
          </View>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    backgroundColor: '#4ecdc4',
    padding: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 15,
  },
  statCard: {
    backgroundColor: '#fff',
    width: '48%',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
  },
  chartContainer: {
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
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  barContainer: {
    marginTop: 10,
  },
  barWrapper: {
    marginBottom: 20,
  },
  barLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#555',
  },
  barBackground: {
    backgroundColor: '#e0e0e0',
    height: 30,
    borderRadius: 15,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 15,
  },
  barPercentage: {
    marginTop: 5,
    fontSize: 14,
    color: '#666',
    textAlign: 'right',
  },
});

export default StatisticsScreen;