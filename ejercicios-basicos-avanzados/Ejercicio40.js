function findArrayIndex(array, text) {
    for (let i = 0; i < array.length; i++) {
        if (array[i] === text) {
            return i; 
        }
    }
    return -1; 
}

const mainCharacters = ["Luke", "Leia", "Han Solo", "Chewbacca", "Rey", "Anakin", "Obi-Wan"];


console.log("Índice de Han Solo:", findArrayIndex(mainCharacters, "Han Solo"));
console.log("Índice de Anakin:", findArrayIndex(mainCharacters, "Anakin"));
console.log("Índice de Yoda:", findArrayIndex(mainCharacters, "Yoda"));