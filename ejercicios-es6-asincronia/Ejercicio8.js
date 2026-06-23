// URL de la API de Game of Thrones
const API_URL = "https://thronesapi.com/api/v2/Characters";

// Seleccionamos los elementos del DOM que vamos a modificar
const characterSelect = document.getElementById("character-list");
const characterImage = document.querySelector(".character-image");

let allCharacters = [];


async function getCharacters() {
    try {
        const response = await fetch(API_URL);
        allCharacters = await response.json();
        
        populateSelect(allCharacters);
    } catch (error) {
        console.error("Error al obtener los personajes:", error);
    }
}

function populateSelect(characters) {
    const defaultOption = document.createElement("option");
    defaultOption.text = "Selecciona un personaje...";
    defaultOption.value = "";
    characterSelect.appendChild(defaultOption);


    characters.forEach(character => {
        const option = document.createElement("option");
        option.value = character.id;
        option.text = character.fullName;
        characterSelect.appendChild(option);
    });
}


characterSelect.addEventListener("change", (event) => {
    const selectedId = event.target.value;


    if (selectedId === "") {
        characterImage.src = "";
        characterImage.alt = "";
        return;
    }


    const foundCharacter = allCharacters.find(char => char.id == selectedId);

    if (foundCharacter) {
        characterImage.src = foundCharacter.imageUrl;
        characterImage.alt = `Imagen de ${foundCharacter.fullName}`;
    }
});


getCharacters();