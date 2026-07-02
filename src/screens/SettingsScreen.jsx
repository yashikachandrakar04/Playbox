import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Switch,
  TouchableOpacity,
  Slider,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useGame } from '../context/GameContext';

export default function SettingsScreen() {
  const { gameState, updateGameState } = useGame();
  const [soundEnabled, setSoundEnabled] = useState(gameState.settings.soundEnabled);
  const [animationsEnabled, setAnimationsEnabled] = useState(gameState.settings.animationsEnabled);
  const [difficulty, setDifficulty] = useState(gameState.settings.difficulty);

  const handleSave = () => {
    updateGameState({
      settings: {
        soundEnabled,
        animationsEnabled,
        difficulty,
      },
    });
    Alert.alert('Success', 'Settings saved successfully!');
  };

  return (
    <View style={styles.container}>
      <View style={styles.settingItem}>
        <View style={styles.settingInfo}>
          <Icon name="volume-up" size={24} color="#2E7D32" />
          <Text style={styles.settingLabel}>Sound Effects</Text>
        </View>
        <Switch
          value={soundEnabled}
          onValueChange={setSoundEnabled}
          trackColor={{ false: '#767577', true: '#4CAF50' }}
        />
      </View>

      <View style={styles.settingItem}>
        <View style={styles.settingInfo}>
          <Icon name="animation" size={24} color="#2E7D32" />
          <Text style={styles.settingLabel}>Animations</Text>
        </View>
        <Switch
          value={animationsEnabled}
          onValueChange={setAnimationsEnabled}
          trackColor={{ false: '#767577', true: '#4CAF50' }}
        />
      </View>

      <View style={styles.settingItem}>
        <View style={styles.settingInfo}>
          <Icon name="speed" size={24} color="#2E7D32" />
          <Text style={styles.settingLabel}>Difficulty</Text>
        </View>
        <View style={styles.difficultyContainer}>
          {['easy', 'normal', 'hard'].map((diff) => (
            <TouchableOpacity
              key={diff}
              style={[
                styles.difficultyButton,
                difficulty === diff && styles.difficultyActive,
              ]}
              onPress={() => setDifficulty(diff)}
            >
              <Text style={[
                styles.difficultyText,
                difficulty === diff && styles.difficultyTextActive,
              ]}>
                {diff.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.settingItem}>
        <View style={styles.settingInfo}>
          <Icon name="info" size={24} color="#2E7D32" />
          <Text style={styles.settingLabel}>Game Version</Text>
        </View>
        <Text style={styles.versionText}>1.0.0</Text>
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Icon name="save" size={24} color="#fff" />
        <Text style={styles.saveButtonText}>Save Settings</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 20,
  },
  settingItem: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  settingLabel: {
    fontSize: 16,
    color: '#333',
  },
  difficultyContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  difficultyButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#E0E0E0',
  },
  difficultyActive: {
    backgroundColor: '#4CAF50',
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#666',
  },
  difficultyTextActive: {
    color: '#fff',
  },
  versionText: {
    fontSize: 16,
    color: '#666',
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
    gap: 10,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});