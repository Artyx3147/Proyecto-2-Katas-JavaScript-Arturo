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

const arrayPequeño = []
const arrayMediano = []
const arrayGrande = []

for (const pelicula of movies){
    if (pelicula.durationInMinutes < 100) {
        arrayPequeño.push(pelicula)
    }else if (100 < pelicula.durationInMinutes && pelicula.durationInMinutes < 200){
        arrayMediano.push(pelicula)
    }else{
        arrayGrande.push(pelicula)
    }
}

console.log("Peliculas pequeñas: " , arrayPequeño)
console.log("Peliculas medianas: " , arrayMediano)
console.log("Peliculas grandes: " , arrayGrande)