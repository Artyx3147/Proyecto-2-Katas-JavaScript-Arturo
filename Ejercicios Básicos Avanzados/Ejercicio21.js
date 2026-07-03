const users = [
  { name: "Tony", years: 43 },
  { name: "Peter", years: 18 },
  { name: "Natasha", years: 14 },
  { name: "Bruce", years: 32 },
  { name: "Khamala", years: 16 },
];

const menores = [];
const mayores = [];

for (const persona of users){

    if (persona.years < 18) {
        menores.push(persona)    
    }else{
        mayores.push(persona)
    }
}

console.log("Estos son los menores de edad: " , menores)
console.log("Estos son los mayores de edad: " , mayores)