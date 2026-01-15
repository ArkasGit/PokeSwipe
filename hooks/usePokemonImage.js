import { useState, useMemo } from 'react';

/**
 * Custom hook for managing Pokemon image with fallback logic
 */
export const usePokemonImage = (pokemon) => {
  const [fallbackUrls, setFallbackUrls] = useState({});
  
  // Use pokemon's imageUrl directly, or fallback if one was set for this Pokemon
  const currentImageUrl = useMemo(() => {
    return fallbackUrls[pokemon?.id] || pokemon?.imageUrl;
  }, [pokemon?.id, pokemon?.imageUrl, fallbackUrls]);
  
  // Fallback to official artwork if dream-world image fails
  const handleImageError = () => {
    if (!pokemon?.id) return;
    const fallbackUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`;
    if (fallbackUrls[pokemon.id] !== fallbackUrl) {
      setFallbackUrls(prev => ({
        ...prev,
        [pokemon.id]: fallbackUrl
      }));
    }
  };

  return {
    currentImageUrl,
    handleImageError,
  };
};
