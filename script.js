const container = document.getElementById('movie-container');

// Example movies (replace with API fetch)
const movies = [
  { title: "Inception", rating: 8.8, poster: "https://via.placeholder.com/200x300" },
  { title: "Avengers", rating: 8.5, poster: "https://via.placeholder.com/200x300" },
  { title: "Interstellar", rating: 8.6, poster: "https://via.placeholder.com/200x300" }
];

movies.forEach(movie => {
  const card = document.createElement('div');
  card.className = 'movie-card';
  card.innerHTML = `
    <img src="${movie.poster}" alt="${movie.title}">
    <h3>${movie.title}</h3>
    <p>Rating: ${movie.rating}</p>
  `;
  container.appendChild(card);
});
