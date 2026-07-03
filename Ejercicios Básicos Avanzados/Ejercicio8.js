const avengers = [
  "Hulk",
  "Thor",
  "Iron Man",
  "Captain A.",
  "Spiderman",
  "Captain M.",
];

function findLongestWord(stringList) {
    let palabra = ""

    for (const avenger of stringList){
        if (avenger.length > palabra.length) {
            palabra = avenger
        }
    }

    return palabra
}

console.log(findLongestWord(avengers))