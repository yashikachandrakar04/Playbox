import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useGame } from '../context/GameContext';

const { width, height } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const { gameState, resetGame } = useGame();

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1611996575748-79f0d17edf8e?w=800' }}
      style={styles.background}
      blurRadius={3}
    >
      <View style={styles.overlay}>
        <View style={styles.header}>
          <Text style={styles.title}>🕹️ LUDO</Text>
          <Text style={styles.subtitle}>Classic Board Game</Text>
        </View>

        <View style={styles.menuContainer}>
          <TouchableOpacity
            style={styles.menuButton}
            onPress={() => {
              resetGame();
              navigation.navigate('Game');
            }}
          >
            <Icon name="play-arrow" size={30} color="#fff" />
            <Text style={styles.menuButtonText}>Start Game</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.menuButton, styles.secondaryButton]}
            onPress={() => navigation.navigate('HowToPlay')}
          >
            <Icon name="help-outline" size={30} color="#fff" />
            <Text style={styles.menuButtonText}>How to Play</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.menuButton, styles.secondaryButton]}
            onPress={() => navigation.navigate('Profile')}
          >
            <Icon name="emoji-events" size={30} color="#fff" />
            <Text style={styles.menuButtonText}>Statistics</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Best played with friends!</Text>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: width,
    height: height,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 60,
  },
  title: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#FFD700',
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  subtitle: {
    fontSize: 20,
    color: '#fff',
    marginTop: 10,
  },
  menuContainer: {
    width: '80%',
    gap: 20,
  },
  menuButton: {
    backgroundColor: '#4CAF50',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 15,
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  secondaryButton: {
    backgroundColor: '#FF9800',
  },
  menuButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  footer: {
    position: 'absolute',
    bottom: 30,
  },
  footerText: {
    color: '#fff',
    fontSize: 14,
  },
});