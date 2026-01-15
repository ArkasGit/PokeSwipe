import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import { BoxShadow } from 'react-native-shadow';
import { usePokemonImage } from '../hooks/usePokemonImage';
import { usePokemonTypes } from '../hooks/usePokemonTypes';
import { useCardShadow } from '../hooks/useCardShadow';

export const PokemonCard = ({ pokemon, theme, onLike, onDislike, showButtons = false }) => {
  const isDarkMode = theme === 'dark';
  const styles = createStyles(isDarkMode);
  
  const { currentImageUrl, handleImageError } = usePokemonImage(pokemon);
  const { getTypeColor, getTypeEmoji } = usePokemonTypes();
  const shadowOpt = useCardShadow(isDarkMode);

  return (
    <BoxShadow setting={shadowOpt}>
      <View style={styles.card}>
        <View style={styles.imageContainer}>
          {currentImageUrl && (
            <Image
              key={`${pokemon?.id}-${currentImageUrl}`}
              source={{ uri: currentImageUrl }}
              style={styles.image}
              resizeMode="contain"
              onError={handleImageError}
            />
          )}
        </View>
        
        <View style={styles.infoContainer}>
          <Text style={styles.name}>{pokemon.name}</Text>
          <View style={styles.abilitiesContainer}>
              <View style={styles.typesContainer}>
        {pokemon.types.map((type, typeIndex) => (
          <View
            key={typeIndex}
            style={[
              styles.typeBadge,
              { backgroundColor: getTypeColor(type) },
            ]}
          >
            <Text style={styles.typeEmoji}>{getTypeEmoji(type)}</Text>
            <Text style={styles.typeText}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </Text>
          </View>
        ))}
      </View> 
          </View>

          {showButtons && (
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={[styles.actionButton, styles.dislikeButton]}
                onPress={() => onDislike && onDislike()}
              >
                <Text style={styles.buttonText}>👎</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionButton, styles.likeButton]}
                onPress={() => onLike && onLike()}
              >
                <Text style={styles.buttonText}>👍</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </BoxShadow>
  );
};

const createStyles = (isDarkMode) =>
  StyleSheet.create({
    card: {
      width: '100%',
      maxWidth: '100%',
      height: '100%',
      backgroundColor: isDarkMode ? '#2a2a2a' : '#ffffff',
      borderRadius: 20,
      overflow: 'hidden',
    },
    imageContainer: {
      height: '60%',
      width: '100%',
      backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f8f8',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 10,
    },
    image: {
      width: '100%',
      height: '100%',
    },
    infoContainer: {
      padding: 20,
      backgroundColor: isDarkMode ? '#2a2a2a' : '#ffffff',
    },
    name: {
      fontSize: 25,
      fontWeight: 'bold',
      color: isDarkMode ? '#ffffff' : '#333333',
      marginBottom: 5,
      textAlign: 'center',
    },
    typesContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      marginBottom: 10,
      gap: 8,
    },
    typeBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 10,
      marginHorizontal: 4,
      gap: 4,
    },
    typeEmoji: {
      fontSize: 12,
    },
    typeText: {
      color: '#ffffff',
      fontSize: 10,
      fontWeight: '600',
    },
    abilitiesContainer: {
      marginTop: 10,
      width: '100%',
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: 8,
    },
    abilitiesTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: isDarkMode ? '#e0e0e0' : '#666666',
      marginBottom: 10,
    },
    abilityBadge: {
      backgroundColor: isDarkMode ? '#3a3a3a' : '#f0f0f0',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 12,
      marginBottom: 6,
    },
    abilityText: {
      color: isDarkMode ? '#ffffff' : '#333333',
      fontSize: 10,
    },
    buttonContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      // marginTop: '10%',
      height: '30%',
      // paddingTop: '10%',,
      alignItems: 'center',
      borderTopWidth: 1,
      borderTopColor: isDarkMode ? '#3a3a3a' : '#e0e0e0',
    },
    actionButton: {
      width: '40%',
      height: '70%',
      borderRadius: 35,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 4,
      elevation: 5,
    },
    likeButton: {
      backgroundColor: '#4CAF50',
    },
    dislikeButton: {
      backgroundColor: '#F44336',
    },
    buttonText: {
      fontSize: 22,
    },
  });
