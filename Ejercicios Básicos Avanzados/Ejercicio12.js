const duplicates = [
  'sushi',
  'pizza',
  'burger',
  'potatoe',
  'pasta',
  'ice-cream',
  'pizza',
  'chicken',
  'onion rings',
  'pasta',
  'soda'
];
function removeDuplicates(list) {
    const nuevoArray = [];

    for (const palabra of list){
        if (nuevoArray.includes(palabra)){
            console.log(palabra + " ya esta en el array")
        }else{
            nuevoArray.push(palabra)
        }
    }

    console.log(nuevoArray)
}

removeDuplicates(duplicates)