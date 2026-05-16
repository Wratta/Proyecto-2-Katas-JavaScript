const movies = [
  { name: "Titan A.E.", durationInMinutes: 130 },
  { name: "Nightmare before Christmas", durationInMinutes: 225 },
  { name: "Inception", durationInMinutes: 165 },
  { name: "The Lord of the Rings", durationInMinutes: 967 },
  { name: "Star Wars: A New Hope", durationInMinutes: 214 },
  { name: "Terminator", durationInMinutes: 140 },
  { name: "Spirited Away", durationInMinutes: 80 },
  { name: "The Matrix", durationInMinutes: 136 },
  { name: "Amélie", durationInMinutes: 110 },
  { name: "Eternal Sunshine of the Spotless Mind", durationInMinutes: 108 },
];

const smallMovies = [];  // < 100 min
const mediumMovies = []; // > 100 min y < 200 min
const largeMovies = [];  // > 200 min


for (const movie of movies) {
  const duration = movie.durationInMinutes;

  if (duration < 100) {
    smallMovies.push(movie);
  } else if (duration >= 100 && duration < 200) {

    mediumMovies.push(movie);
  } else {
    largeMovies.push(movie);
  }
}

console.log("Películas Pequeñas (<100min):", smallMovies);
console.log("Películas Medianas (100-200min):", mediumMovies);
console.log("Películas Grandes (>200min):", largeMovies);