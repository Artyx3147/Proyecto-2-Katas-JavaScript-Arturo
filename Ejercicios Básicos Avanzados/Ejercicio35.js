const mutants = [
  { name: 'Wolverine', power: 'regeneration' },
  { name: 'Magneto', power: 'magnetism' },
  { name: 'Professor X', power: 'telepathy' },
  { name: 'Jean Grey', power: 'telekinesis' },
  { name: 'Rogue', power: 'power absorption' },
  { name: 'Storm', power: 'weather manipulation' },
  { name: 'Mystique', power: 'shape-shifting' },
  { name: 'Beast', power: 'superhuman strength' },
  { name: 'Colossus', power: 'steel skin' },
  { name: 'Nightcrawler', power: 'teleportation' }
];

function findMutantByPower(mutants, power) {
    let encontrado = false

    for (const personaje of mutants){
        if (personaje.power == power) {
            encontrado = true
            break;
        }
    }

    if (encontrado) {
        console.log("Se encontró a un mutante con ese poder")
    }else{
        console.log("No se encontró a ningún mutante")
    }
}

findMutantByPower(mutants, "teleportation")
findMutantByPower(mutants, "invisibility")