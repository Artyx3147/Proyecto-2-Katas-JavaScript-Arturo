const streamers = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];

const filterInput = document.querySelector('[data-function="toFilterStreamers"]');

filterInput.addEventListener('input', (event) => {
    const searchWord = event.target.value.toLowerCase().trim();

    const filteredStreamers = streamers.filter(streamer => {
        return streamer.name.toLowerCase().includes(searchWord);
    });

    console.log(filteredStreamers);
});