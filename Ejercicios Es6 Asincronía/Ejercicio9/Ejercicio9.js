const pokemonImage = document.querySelector('.random-image');

const getRandomId = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

const fetchRandomPokemon = async () => {
    const pokemonId = getRandomId(1, 151);
    
    const API_URL = `https://pokeapi.co/api/v2/pokemon/${pokemonId}`;

    try {
        const response = await fetch(API_URL);
        const pokemonData = await response.json();

        const imageUrl = pokemonData.sprites.front_default;
        
        pokemonImage.src = imageUrl;
        pokemonImage.alt = `Imagen de ${pokemonData.name}`;

        console.log(`¡Te ha tocado a ${pokemonData.name.toUpperCase()} (ID: ${pokemonId})!`);

    } catch (error) {
        console.error('Error al conectar con la PokeAPI:', error);
    }
};

fetchRandomPokemon();