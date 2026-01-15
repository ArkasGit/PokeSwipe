import React, { useCallback, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated from 'react-native-reanimated';
import { GestureDetector } from 'react-native-gesture-handler';
import { PokemonCard } from './PokemonCard';
import { usePokemonLoader } from '../hooks/usePokemonLoader';
import { useSwipeGesture } from '../hooks/useSwipeGesture';
import { useDeviceDimensions } from '../hooks/useDeviceDimensions';

export const SwipeScreen = ({ likedPokemon, setLikedPokemon, theme }) => {
  const isDarkMode = theme === 'dark';
  const { isTablet } = useDeviceDimensions();
  const styles = createStyles(isDarkMode, isTablet);
  
  const {
    currentPokemon,
    nextPokemon,
    loading,
    currentPokemonRef,
    loadPokemon,
    moveNextToCurrent,
  } = usePokemonLoader();

  const completeSwipe = useCallback((direction) => {
    const pokemon = currentPokemonRef.current;
    if (pokemon && direction === 'right') {
      setLikedPokemon(prev => [...prev, pokemon]);
    }
    moveNextToCurrent();
  }, [currentPokemonRef, setLikedPokemon, moveNextToCurrent]);

  const {
    panGesture,
    resetCardOnNewPokemon,
    handleSwipe,
    animatedCardStyle,
    likeOpacity,
    dislikeOpacity,
  } = useSwipeGesture(currentPokemon, completeSwipe);

  useEffect(() => {
    loadPokemon(true, resetCardOnNewPokemon);
    // Preload next Pokemon
    loadPokemon(false);
  }, [loadPokemon, resetCardOnNewPokemon]);

  if (loading && !currentPokemon) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#4CAF50" />
          <Text style={styles.loadingText}>Loading Pokémon...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>PokéSwipe</Text>
        <View style={styles.headerRight}>
          <Text style={[
            styles.likedCount,
            likedPokemon.length === 0 && styles.likedCountDisabled
          ]}>
            ❤️ {likedPokemon.length}
          </Text>
        </View>
      </View>

      <View style={styles.cardContainer} pointerEvents="box-none">
        {nextPokemon && (
          <View style={styles.nextCard} pointerEvents="none">
            <View style={styles.cardInnerWrapper}>
              <PokemonCard pokemon={nextPokemon} theme={theme} showButtons={false} />
            </View>
          </View>
        )}
        
        {currentPokemon && (
          <GestureDetector gesture={panGesture}>
            <Animated.View 
              style={[styles.cardWrapper, animatedCardStyle]}
              pointerEvents="box-none"
            >
              <View pointerEvents="auto" style={styles.cardInnerWrapper}>
                <PokemonCard 
                  pokemon={currentPokemon} 
                  theme={theme} 
                  showButtons={true}
                  onLike={() => handleSwipe('right')}
                  onDislike={() => handleSwipe('left')}
                />
              </View>
            </Animated.View>
          </GestureDetector>
        )}
        {loading && currentPokemon && (
          <View style={styles.loadingOverlay} pointerEvents="none">
            <ActivityIndicator size="large" color="#4CAF50" />
          </View>
        )}

        <Animated.View style={[styles.likeLabel, likeOpacity]} pointerEvents="none">
          <Text style={styles.likeLabelText}>LIKE</Text>
        </Animated.View>

        <Animated.View style={[styles.dislikeLabel, dislikeOpacity]} pointerEvents="none">
          <Text style={styles.dislikeLabelText}>DISLIKE</Text>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
};

const createStyles = (isDarkMode, isTablet = false) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDarkMode ? '#1a1a1a' : '#f5f5f5',
    },
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    loadingText: {
      marginTop: 20,
      fontSize: 18,
      color: isDarkMode ? '#e0e0e0' : '#666666',
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingVertical: 15,
      backgroundColor: isDarkMode ? '#2a2a2a' : '#ffffff',
      borderBottomWidth: 1,
      borderBottomColor: isDarkMode ? '#3a3a3a' : '#e0e0e0',
    },
    headerTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: isDarkMode ? '#ffffff' : '#333333',
    },
    headerRight: {
      minWidth: 60,
      alignItems: 'flex-end',
      padding: 4,
    },
    likedCount: {
      fontSize: 18,
      color: isDarkMode ? '#ffffff' : '#333333',
      fontWeight: 'bold',
    },
    likedCountDisabled: {
      opacity: 0.5,
    },
    cardContainer: {
      flex: 1,
      // backgroundColor: 'red',
      // height: '80%',
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
    },
    cardWrapper: {
      position: 'absolute',
      top: '2%',
      width: '100%',
      height: '90%',
      paddingHorizontal: isTablet ? 0 : 16,
      alignItems: 'stretch',
    },
    cardInnerWrapper: {
      height: '90%',
      // backgroundColor: 'red',
      width: '100%',
    },
    nextCard: {
      position: 'absolute',
      top: '5%',
      width: '100%',
      paddingHorizontal: isTablet ? 0 : 16,
      alignItems: 'stretch',
      opacity: 0.5,
      transform: [{ scale: 0.95 }],
    },
    loadingOverlay: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: [{ translateX: -25 }, { translateY: -25 }],
      zIndex: 1000,
    },
    likeLabel: {
      position: 'absolute',
      top: 100,
      right: 40,
      borderWidth: 4,
      borderColor: '#4CAF50',
      borderRadius: 10,
      padding: 10,
      transform: [{ rotate: '15deg' }],
    },
    likeLabelText: {
      fontSize: 32,
      fontWeight: 'bold',
      color: '#4CAF50',
    },
    dislikeLabel: {
      position: 'absolute',
      top: 100,
      left: 40,
      borderWidth: 4,
      borderColor: '#F44336',
      borderRadius: 10,
      padding: 10,
      transform: [{ rotate: '-15deg' }],
    },
    dislikeLabelText: {
      fontSize: 32,
      fontWeight: 'bold',
      color: '#F44336',
    },
  });
