const express = require('express');
const fs = require('fs');
const app = express();
app.use(express.json());
app.get('/movies', (req, res) => {
    const movies = fs.readFileSync('./movies.json');
    const movieJson = JSON.parse(movies);
    res.status(200).send(movies);
})

app.get('/movies/:id', (req, res) => {
    const id = req.params.id;
    const movies = fs.readFileSync('./movies.json');
    const movieJson = JSON.parse(movies);
    const movie = movieJson.find(movie => movie.id == id);
    movie ? res.status(200).send(movie) : res.status(404).send({ message: 'Movie not found' });
})

app.post('/movies', (req, res) => {
    const { name, genre } = req.body;
    if(!name || !genre) {
        res.status(400).send({ message: 'Name and genre are required'});
    } else {
        const movies = fs.readFileSync('./movies.json');
        const movieJson = JSON.parse(movies);
        movieJson.push({id: movieJson.length + 1, name, genre})
        fs.writeFileSync('./movies.json', JSON.stringify(movieJson));
        res.status(201).send({ message : 'Movie created successfully'});
    }
})

app.get('/', (req, res)=> {
    res.status(200).send('Welcome to Movie Buffet');
})

app.listen(3000, () => {
    console.log('Server running on port 3000');
})