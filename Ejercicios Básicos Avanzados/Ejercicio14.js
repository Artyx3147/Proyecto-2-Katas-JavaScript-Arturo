const words = [
  'code',
  'repeat',
  'eat',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code'
];

function repeatCounter(list) {
    let contador = {}

    for (const palabra of list){
        contador[palabra] = (contador[palabra] || 0) + 1 
    }

    return contador
}

console.log(repeatCounter(words))