// Script to handle api calls

const API_KEY = "d4d762e5fe8055b481c6d5e89aa60903";
const BASE_URL = "https://api.themoviedb.org/3";

// Export the most popular movies
export const getPopularMovies = async() => {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    const data = await response.json();
    return data.results;
};
// Search for movies
export const searchMovies = async(query) => {
    const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    const data = await response.json();
    return data.results;
};