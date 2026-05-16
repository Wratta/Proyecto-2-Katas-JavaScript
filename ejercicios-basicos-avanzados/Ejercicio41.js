function rollDice(faces) {
  const result = Math.floor(Math.random() * faces) + 1;
  return result;
}

// Ejemplos de tiradas:
console.log("Tirada dado de 6 caras:", rollDice(6));
console.log("Tirada dado de 20 caras (RPG):", rollDice(20));
console.log("Tirada dado de 12 caras:", rollDice(12));