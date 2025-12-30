const movies = [
    { title: "Sinners", year: 2025, genre: "Horror / Drama", rating: 9.7, img: "https://upload.wikimedia.org/wikipedia/en/5/5f/Sinners_%282025_film%29_poster.jpg?20250426000408"},
    { title: "Black Bag", year: 2025, genre: "Action / Thriller", rating: 9.6, img: "https://image.tmdb.org/t/p/original/PwzNGBtMXNACjolmvNhg7GYEvB.jpg" },
    { title: "The Godfather", year: 1972, genre: "Crime", rating: 9.2, img: "https://www.themoviedb.org/t/p/original/3bhkrj58Vtu7enYsRolD1fZdja1.jpg" },
    { title: "Inception", year: 2010, genre: "Sci-Fi", rating: 8.8, img: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg" },
    { title: "Interstellar", year: 2014, genre: "Adventure", rating: 8.7, img: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg" }
];

const movieGrid = document.getElementById('movieGrid');
const searchInput = document.getElementById('movieSearch');

function displayMovies(list) {
    movieGrid.innerHTML = ""; 
    list.forEach(movie => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <div class="rating">★ ${movie.rating}</div>
            <img src="${movie.img}" alt="${movie.title}">
            <div class="card-info">
                <h3>${movie.title}</h3>
                <p>${movie.genre} | ${movie.year}</p>
                <button class="like-btn" onclick="toggleLike(this)">Add to Favorites</button>
            </div>
        `;
        movieGrid.appendChild(card);
    });
}

searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = movies.filter(m => m.title.toLowerCase().includes(term));
    displayMovies(filtered);
});

function toggleLike(btn) {
    btn.classList.toggle('liked');
    btn.innerHTML = btn.classList.contains('liked') ? "❤️ Saved" : "Add to Favorites";
}

// Initial Call
displayMovies(movies);