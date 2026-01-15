import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const WelcomeScreen = ({ onStart }) => {
  const isDarkMode = useColorScheme() === 'dark';
  
  const styles = createStyles(isDarkMode);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.logo}>PokéAPI</Text>
        
        <View style={styles.card}>
          <View style={styles.heartIcon}>
            <Text style={styles.heart}>❤️</Text>
          </View>
          
          <Text style={styles.title}>How to Play PokéSwipe</Text>
          
          <View style={styles.instructions}>
            <Text style={styles.instructionText}>
              Pokémon Appear One at a Time
            </Text>
            <Text style={styles.instructionText}>
              Choose 'Like' or 'Dislike'
            </Text>
            <Text style={styles.instructionText}>
              Build Your Favorite Team
            </Text>
          </View>
          
          <TouchableOpacity style={styles.startButton} onPress={onStart}>
            <Text style={styles.startButtonText}>Let's Go!</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const createStyles = (isDarkMode) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDarkMode ? '#1a1a1a' : '#f5f5f5',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    },
    content: {
      width: '100%',
      maxWidth: 400,
      alignItems: 'center',
    },
    logo: {
      fontSize: 32,
      fontWeight: 'bold',
      color: '#FFCB05',
      textShadowColor: '#3B4CCA',
      textShadowOffset: { width: 2, height: 2 },
      textShadowRadius: 4,
      marginBottom: 30,
    },
    card: {
      backgroundColor: isDarkMode ? '#2a2a2a' : '#ffffff',
      borderRadius: 20,
      padding: 30,
      width: '100%',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 5,
      position: 'relative',
    },
    heartIcon: {
      position: 'absolute',
      top: 20,
      right: 20,
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: isDarkMode ? '#ff6b9d' : '#ffb3d1',
      justifyContent: 'center',
      alignItems: 'center',
    },
    heart: {
      fontSize: 20,
    },
    title: {
      fontSize: 28,
      fontWeight: 'bold',
      color: isDarkMode ? '#ffffff' : '#333333',
      marginBottom: 30,
      fontFamily: 'System',
    },
    instructions: {
      marginBottom: 40,
    },
    instructionText: {
      fontSize: 18,
      color: isDarkMode ? '#e0e0e0' : '#666666',
      marginBottom: 15,
      lineHeight: 26,
    },
    startButton: {
      backgroundColor: '#4CAF50',
      borderRadius: 12,
      paddingVertical: 16,
      paddingHorizontal: 32,
      alignItems: 'center',
      borderWidth: 2,
      borderColor: '#45a049',
    },
    startButtonText: {
      color: '#ffffff',
      fontSize: 20,
      fontWeight: 'bold',
    },
  });
