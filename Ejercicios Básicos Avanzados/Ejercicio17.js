const aliens = {
    name: 'Xenomorph',
    species: 'Xenomorph XX121',
    origin: 'Unknown',
    weight: 180
};

for (const alien in aliens){
    console.log("La propiedad " + alien + " tiene como valor: " + aliens[alien])
}