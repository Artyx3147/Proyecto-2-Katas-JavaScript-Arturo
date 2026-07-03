const capitals = {
  Spain: 'Madrid',
  France: 'Paris',
  Italy: 'Rome',
  Germany: 'Berlin',
  Portugal: 'Lisbon',
  Poland: 'Warsaw',
  Greece: 'Athens',
  Austria: 'Vienna',
  Hungary: 'Budapest',
  Ireland: 'Dublin'
};

function getCapital(country) {
    const capital = capitals[country]

    if (capital) {
        return "La capital de " + country + " es " + capital
    }else{
        return "El país no se encuentra en la lista"
    }
}

console.log(getCapital("Spain"))
console.log(getCapital("Colombia"))