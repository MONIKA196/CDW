const movieServices = require('../services/movies');

const getAllMovies = (req, res) => {
    const movies = movieServices.getAllMovies();
    res.status(200).send(movies);
}

const getMovieById = (req, res) => {
    const id = req.params.id;
    const movie = movieServices.getMovieById(id);
    movie ? res.status(200).send(movie) : res.status(404).send({ message: 'Movie not found' });
}