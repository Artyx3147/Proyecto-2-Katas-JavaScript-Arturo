const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];

const lista = document.getElementById('lista-albumes');

albums.forEach((album) => {
    const li = document.createElement('li');
    
    li.textContent = album;
    
    lista.appendChild(li);
});