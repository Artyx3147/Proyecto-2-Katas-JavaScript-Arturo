const fantasticFour = [
  "La antorcha humana",
  "Mr. Fantástico",
  "La mujer invisible",
  "La cosa",
];

function swap(array, indiceUno, indiceDos) {
    if (indiceUno < 0 || indiceUno >= array.length || indiceDos < 0 || indiceDos >= array.length) {
        console.log("El índice no existe");
        return array;
    } else {
        let temporal = array[indiceUno];
        
        array[indiceUno] = array[indiceDos];
        array[indiceDos] = temporal;
        
        return array;
    }
}

console.log(swap(fantasticFour, 0, 2));