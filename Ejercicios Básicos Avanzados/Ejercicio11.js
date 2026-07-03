const mixedElements = [
  6,
  1,
  "Marvel",
  1,
  "hamburguesa",
  "10",
  "Prometeo",
  8,
  "Hola mundo",
];
function averageWord(list) {
    let suma = 0

    for (const elemento of list){
        if (typeof elemento == "number") {
            suma += elemento
        }else if (typeof elemento == "string"){
            suma += elemento.length
        }
    }

    return suma
}

console.log(averageWord(mixedElements))