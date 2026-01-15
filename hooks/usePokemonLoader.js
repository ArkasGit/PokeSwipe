import { useState, useEffect, useCallback, useRef } from 'react';
import { Alert } from 'react-native';
import { fetchRandomPokemon } from '../services/pokemonApi';

/**
 * Custom hook for managing Pokemon loading state and logic
 */
export const usePokemonLoader = () => {
  const [currentPokemon, setCurrentPokemon] = useState(null);
  const [nextPokemon, setNextPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const currentPokemonRef = useRef(currentPokemon);

  // Keep ref in sync with state
  useEffect(() => {
    currentPokemonRef.current = currentPokemon;
  }, [currentPokemon]);

  const loadPokemon = useCallback(async (setAsCurrent = false, onLoadComplete) => {
    try {
      // Only show loading if we don't have a current Pokemon
      if (setAsCurrent || currentPokemonRef.current === null) {
        setLoading(true);
      }
      const pokemon = await fetchRandomPokemon();
      if (setAsCurrent || currentPokemonRef.current === null) {
        setCurrentPokemon(pokemon);
        if (onLoadComplete) onLoadComplete();
        setLoading(false);
      } else {
        setNextPokemon(pokemon);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to load Pokémon. Please try again.');
      console.error('Error fetching Pokémon:', error);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPokemon(true);
    // Preload next Pokemon
    loadPokemon(false);
  }, [loadPokemon]);

  const moveNextToCurrent = useCallback((onMove) => {
    setNextPokemon(prevNext => {
      if (prevNext) {
        setCurrentPokemon(prevNext);
        // Preload the next Pokemon
        loadPokemon(false);
        if (onMove) onMove(prevNext);
      } else {
        // If no next Pokemon, load a new one as current
        loadPokemon(true);
      }
      return null;
    });
  }, [loadPokemon]);

  return {
    currentPokemon,
    nextPokemon,
    loading,
    currentPokemonRef,
    loadPokemon,
    moveNextToCurrent,
  };
};
