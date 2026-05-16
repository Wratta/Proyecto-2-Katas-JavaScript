const tracks = [
  { title: 'Enter Sandman', genre: 'Metal' },
  { title: 'Back in Black', genre: 'Rock' },
  { title: 'Bohemian Rhapsody', genre: 'Rock' },
  { title: 'Blinding Lights', genre: 'Pop' },
  { title: 'Old Town Road', genre: 'Country' },
  { title: 'Smells Like Teen Spirit', genre: 'Grunge' },
  { title: 'Bad Guy', genre: 'Pop' },
  { title: 'Thunderstruck', genre: 'Rock' },
  { title: 'Hotel California', genre: 'Rock' },
  { title: 'Stairway to Heaven', genre: 'Rock' }
];

function classifyByGenre(trackList) {
  const musicLibrary = {}; 

  for (const track of trackList) {
    const genre = track.genre;

    if (!musicLibrary[genre]) {
      musicLibrary[genre] = [];
    }

    musicLibrary[genre].push(track);
  }

  return musicLibrary;
}

const result = classifyByGenre(tracks);
console.log(result);