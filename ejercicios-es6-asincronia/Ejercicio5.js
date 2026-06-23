const inputFilter = document.querySelector('[data-function="toFilterStreamers"]');

const streamers = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];

inputFilter.addEventListener('input', (event) => {
    const searchWord = event.target.value.toLowerCase();

    const filteredStreamers = streamers.filter(streamer => {
        return streamer.name.toLowerCase().includes(searchWord);
    });

    console.log(filteredStreamers);
});