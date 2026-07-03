const names = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];
function nameFinder(nameList) {
    let posicion = 0
    let encontrado = false

    for (const nombre of nameList){
        if (nombre == 'Logan'){
            posicion = nameList.indexOf(nombre)
            encontrado = true
        }
    }

    if (encontrado) {
        console.log("Se ha encontrado " + encontrado + " en la posición: " + (posicion+1))
    }else{
        console.log("No se ha encontrado: " + encontrado)
    }
}

nameFinder(names)