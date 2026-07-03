function findArrayIndex(array, text) {
    for (let i = 0; i < array.length; i++) {
        if (array[i] === text) {
            return i + 1;
        }
    }
    return -1; 
}

const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

const indexYoda = findArrayIndex(mainCharacters, "Yoda");
console.log("Yoda está en la posición: " + indexYoda);

const indexLuke = findArrayIndex(mainCharacters, "Luke");
console.log("Yoda está en la posición: " + indexLuke);