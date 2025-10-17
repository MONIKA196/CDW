const fs = require('fs');

const getAllMovies = () => {
    const movies = fs.readFileSync('./movies.json');
    const movieJson = JSON.parse(movies);
    return movieJson;
}

const getMovieById = (id) => {
    const movies = fs.readFileSync('./movies.json');
    const movieJson = JSON.parse(movies);
    const movie = movieJson.find(movie => movie.id == id);
    return movie;
}

const createMovie = (name, genre) => {
    const movies = fs.readFileSync('./movies.json');
    const movieJson = JSON.parse(movies);
    movieJson.push({id: movieJson.length + 1, name, genre})
    fs.writeFileSync('./movies.json', JSON.stringify(movieJson));
}

module.exports = {
    getAllMovies,
    getMovieById,
    createMovie
}