// 1. Seleccionamos el elemento de la imagen en el DOM
const pokemonImage = document.querySelector(".random-image");

function getRandomId(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function getRandomPokemon() {
    const randomId = getRandomId(1, 151);
    
    const API_URL = `https://pokeapi.co/api/v2/pokemon/${randomId}`;

    try {
        const response = await fetch(API_URL);
        const pokemonData = await response.json();


        const pokemonSprite = pokemonData.sprites.front_default;

        pokemonImage.src = pokemonSprite;
        pokemonImage.alt = `Imagen de ${pokemonData.name}`;
        
        console.log(`¡Te ha tocado un ${pokemonData.name.toUpperCase()}!`);

    } catch (error) {
        console.error("Error al obtener el Pokémon aleatorio:", error);
    }
}

getRandomPokemon();