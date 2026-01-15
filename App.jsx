/**
 * PokéSwipe - Tinder-style Pokémon Swiping App
 *
 * @format
 */

import React, { useState } from 'react';
import { StatusBar, useColorScheme, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { WelcomeScreen } from './components/WelcomeScreen';
import { SwipeScreen } from './components/SwipeScreen';
import { DreamTeamScreen } from './components/DreamTeamScreen';
import { SettingsScreen } from './components/SettingsScreen';
import Pokeball from './assets/Icons/Pokeball';

const Tab = createBottomTabNavigator();

function MainTabs({ likedPokemon, setLikedPokemon, theme, setTheme }) {
  const isDarkMode = theme === 'dark';

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#4CAF50',
        tabBarInactiveTintColor: isDarkMode ? '#888888' : '#666666',
        tabBarStyle: {
          backgroundColor: isDarkMode ? '#2a2a2a' : '#ffffff',
          borderTopColor: isDarkMode ? '#3a3a3a' : '#e0e0e0',
          borderTopWidth: 1,
          paddingBottom: 5,
          paddingTop: 5,
          height: 75,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen
        name="Swipe"
        options={{
          tabBarLabel: 'Swipe',
          tabBarIcon: ({ color, size }) => (
            <Pokeball width={size} height={size} color={color} />
          ),
        }}
      >
        {() => (
          <SwipeScreen
            likedPokemon={likedPokemon}
            setLikedPokemon={setLikedPokemon}
            theme={theme}
          />
        )}
      </Tab.Screen>
      <Tab.Screen
        name="DreamTeam"
        options={{
          tabBarLabel: 'Dream Team',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: 20, color }}>❤️</Text>
          ),
        }}
      >
        {() => <DreamTeamScreen likedPokemon={likedPokemon} theme={theme} />}
      </Tab.Screen>
      <Tab.Screen
        name="Settings"
        options={{
          tabBarLabel: 'Settings',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: 20, color }}>⚙️</Text>
          ),
        }}
      >
        {() => <SettingsScreen theme={theme} setTheme={setTheme} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

function App() {
  const systemColorScheme = useColorScheme();
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [likedPokemon, setLikedPokemon] = useState([]);
  const [theme, setTheme] = useState(systemColorScheme || 'light');
  const isDarkMode = theme === 'dark';

  const handleStart = () => {
    setCurrentScreen('main');
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <NavigationContainer>
          <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
          {currentScreen === 'welcome' ? (
            <WelcomeScreen onStart={handleStart} />
          ) : (
            <MainTabs
              likedPokemon={likedPokemon}
              setLikedPokemon={setLikedPokemon}
              theme={theme}
              setTheme={setTheme}
            />
          )}
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default App;
