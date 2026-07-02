import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import TabNavigator from './TabNavigator';
import GameScreen from '../screens/GameScreen';
import HowToPlayScreen from '../screens/HowToPlayScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#2E7D32',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="MainTabs" 
        component={TabNavigator} 
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="Game" 
        component={GameScreen} 
        options={{ title: 'Ludo Game' }}
      />
      <Stack.Screen 
        name="HowToPlay" 
        component={HowToPlayScreen} 
        options={{ title: 'How to Play' }}
      />
    </Stack.Navigator>
  );
}