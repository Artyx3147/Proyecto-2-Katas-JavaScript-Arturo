const movies = [
  {
    title: "Bracula: Condemor II",
    duration: 192,
    categories: ["comedia", "aventura"],
  },
  {
    title: "Spider-Man: No Way Home",
    duration: 122,
    categories: ["aventura", "acción"],
  },
  {
    title: "The Voices",
    duration: 223,
    categories: ["comedia", "thriller"],
  },
  {
    title: "Shrek",
    duration: 111,
    categories: ["comedia", "aventura", "animación"],
  },
];

let arrayCategorias = []

for (const pelicula of movies){
    for (const categoría of pelicula.categories){
        if (!arrayCategorias.includes(categoría)){
            arrayCategorias.push(categoría)
        }
    }
}

console.log("Categorías: " + arrayCategorias)