import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePokemonImage } from '../hooks/usePokemonImage';
import { usePokemonTypes } from '../hooks/usePokemonTypes';

const PokemonGridCard = ({ pokemon, isDarkMode, styles }) => {
  const { currentImageUrl, handleImageError } = usePokemonImage(pokemon);
  const { getTypeColor } = usePokemonTypes();

  return (
    <View style={styles.pokemonCard}>
      <View style={styles.imageWrapper}>
        {currentImageUrl && (
          <Image
            source={{ uri: currentImageUrl }}
            style={styles.pokemonImage}
            resizeMode="contain"
            onError={handleImageError}
          />
        )}
      </View>
      <Text style={styles.pokemonName}>
        {pokemon.name.toUpperCase()}
      </Text>
      {/* <View style={styles.typesContainer}>
        {pokemon.types.map((type, typeIndex) => (
          <View
            key={typeIndex}
            style={[
              styles.typeBadge,
              { backgroundColor: getTypeColor(type) },
            ]}
          >
            <Text style={styles.typeText}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </Text>
          </View>
        ))}
      </View> */}
    </View>
  );
};

export const DreamTeamScreen = ({ likedPokemon, theme }) => {
  const isDarkMode = theme === 'dark';
  const styles = createStyles(isDarkMode);

  const getTypeColor = (type) => {
    const typeColors = {
      normal: '#A8A878',
      fire: '#F08030',
      water: '#6890F0',
      electric: '#F8D030',
      grass: '#78C850',
      ice: '#98D8D8',
      fighting: '#C03028',
      poison: '#A040A0',
      ground: '#E0C068',
      flying: '#A890F0',
      psychic: '#F85888',
      bug: '#A8B820',
      rock: '#B8A038',
      ghost: '#705898',
      dragon: '#7038F8',
      dark: '#705848',
      steel: '#B8B8D0',
      fairy: '#EE99AC',
    };
    return typeColors[type.toLowerCase()] || '#A8A878';
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>Dream Team</Text>
        <View style={styles.headerRight}>
          <Text style={styles.heartCount}>❤️ {likedPokemon.length}</Text>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Pokémon you have liked</Text>
          <Text style={styles.heart}>❤️</Text>
        </View>

        {likedPokemon.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No Pokémon liked yet. Start swiping to build your dream team!
            </Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {likedPokemon.map((pokemon, index) => (
              <PokemonGridCard 
                key={`${pokemon.id}-${index}`}
                pokemon={pokemon}
                isDarkMode={isDarkMode}
                styles={styles}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const createStyles = (isDarkMode) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDarkMode ? '#1a1a1a' : '#f5f5f5',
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
    logo: {
      fontSize: 24,
      fontWeight: 'bold',
      color: isDarkMode ? '#ffffff' : '#333333',
    },
    headerRight: {
      minWidth: 60,
      alignItems: 'flex-end',
    },
    heartCount: {
      fontSize: 18,
      color: isDarkMode ? '#ffffff' : '#333333',
      fontWeight: 'bold',
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      padding: 20,
    },
    titleContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 30,
      gap: 10,
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      color: isDarkMode ? '#ffffff' : '#333333',
    },
    heart: {
      fontSize: 24,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 100,
    },
    emptyText: {
      fontSize: 18,
      color: isDarkMode ? '#e0e0e0' : '#666666',
      textAlign: 'center',
      lineHeight: 26,
    },
    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      gap: 5,
    },
    pokemonCard: {
      width: '48%',
      backgroundColor: isDarkMode ? '#2a2a2a' : '#ffffff',
      borderRadius: 16,
      padding: 16,
      borderWidth: 2,
      borderColor: isDarkMode ? '#3a3a3a' : '#e0e0e0',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
      marginBottom: 10,
    },
    imageWrapper: {
      width: '100%',
      height: 150,
      backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f8f8',
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 12,
    },
    pokemonImage: {
      width: '100%',
      height: '100%',
    },
    pokemonName: {
      fontSize: 16,
      fontWeight: 'bold',
      color: isDarkMode ? '#ffffff' : '#333333',
      textAlign: 'center',
      marginBottom: 8,
    },
    typesContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: 6,
    },
    typeBadge: {
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 12,
    },
    typeText: {
      color: '#ffffff',
      fontSize: 11,
      fontWeight: '600',
    },
  });
