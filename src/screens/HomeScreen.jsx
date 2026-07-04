// screens/HomeScreen.js
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  Dimensions,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1611996575748-8c1386e7d7c6?w=800' }}
      style={styles.background}
      blurRadius={5}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>🐍 Snake & Ladder 🪜</Text>
          <Text style={styles.subtitle}>Classic Board Game</Text>
          
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.playButton}
              onPress={() => navigation.navigate('GameTabs')}>
              <Text style={styles.buttonText}>Play Game</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.rulesButton}
              onPress={() => navigation.navigate('Rules')}>
              <Text style={styles.buttonText}>How to Play</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.featuresContainer}>
            <Text style={styles.featuresTitle}>Features:</Text>
            <Text style={styles.featureText}>🎲 Random Board Generation</Text>
            <Text style={styles.featureText}>📊 Track Winning Streaks</Text>
            <Text style={styles.featureText}>📜 Game History</Text>
            <Text style={styles.featureText}>👥 Two Player Mode</Text>
            <Text style={styles.featureText}>🎨 Beautiful Animations</Text>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: width,
    height: height,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  subtitle: {
    fontSize: 20,
    color: '#ffd93d',
    marginBottom: 50,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '80%',
    marginBottom: 50,
  },
  playButton: {
    backgroundColor: '#4ecdc4',
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  rulesButton: {
    backgroundColor: '#ff6b6b',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  featuresContainer: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    padding: 20,
    borderRadius: 15,
    width: '90%',
  },
  featuresTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  featureText: {
    fontSize: 16,
    color: '#555',
    marginBottom: 8,
  },
});

export default HomeScreen;