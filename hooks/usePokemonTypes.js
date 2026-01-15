/**
 * Custom hook for Pokemon type utilities (colors and emojis)
 */
export const usePokemonTypes = () => {
  const getTypeColor = (type) => {
    const typeColors = {
      normal: '#E8E8D8',
      fire: '#FFB380',
      water: '#B3D0FF',
      electric: '#FFE666',
      grass: '#C4E8A0',
      ice: '#D8F0F0',
      fighting: '#FF8080',
      poison: '#D080E0',
      ground: '#F0E0A0',
      flying: '#D0C0FF',
      psychic: '#FFB0D0',
      bug: '#D0E080',
      rock: '#E0D080',
      ghost: '#C0A0D0',
      dragon: '#B080FF',
      dark: '#C0A080',
      steel: '#E0E0E8',
      fairy: '#FFC0D8',
    };
    return typeColors[type.toLowerCase()] || '#E8E8D8';
  };

  const getTypeEmoji = (type) => {
    const typeEmojis = {
      normal: '⚪',
      fire: '🔥',
      water: '💧',
      electric: '⚡',
      grass: '🌿',
      ice: '❄️',
      fighting: '👊',
      poison: '☠️',
      ground: '🌍',
      flying: '🦅',
      psychic: '🔮',
      bug: '🐛',
      rock: '🪨',
      ghost: '👻',
      dragon: '🐉',
      dark: '🌑',
      steel: '⚙️',
      fairy: '✨',
    };
    return typeEmojis[type.toLowerCase()] || '⚪';
  };

  return {
    getTypeColor,
    getTypeEmoji,
  };
};
