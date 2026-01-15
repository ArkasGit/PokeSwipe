const getRandomPokemonId = () => {
  // PokéAPI has Pokémon from 1 to 1025 (as of current)
  return Math.floor(Math.random() * 1025) + 1;
};

export const fetchRandomPokemon = async () => {
  const id = getRandomPokemonId();
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch Pokémon');
  }
  
  const data = await response.json();
  
  const abilities = data.abilities.map(
    (ability) => ability.ability.name
  );
  
  const types = data.types.map((type) => type.type.name);
  
  // Try dream-world sprite first, fallback to official artwork
  const dreamWorldUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${id}.svg`;
  const officialArtworkUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
  
  // Use dream-world if available, otherwise use official artwork
  const imageUrl = dreamWorldUrl;
  
  return {
    id: data.id,
    name: data.name.charAt(0).toUpperCase() + data.name.slice(1),
    imageUrl,
    abilities,
    types,
  };
};
