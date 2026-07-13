type Movie = {
  readonly title: string; // n pode ser mais alterado
  year: number;
  [key: string | number]: string | number | boolean;
};

type Movies = {
  [key: string]: Movie;
};

// FEtch endpoint / movies
let movies = {
  movie1: {
    title: 'A Origem',
    year: 2010,
    isFavorite: true,
    genre: 'Ficção Cientifica',
    director: 'Christopher Nolan',
  },
  movie2: {
    title: 'Um Sonho de Liberdade',
    year: 1994,
    isFavorite: true,
    genre: 'Drama',
    runtime: 142,
  },
  movie3: {
    title: 'The Godfather',
    year: 1972,
    isFavorite: false,
    genre: 'Crime',
  },
};

export function showMovies(movies: Movies) {
  //movies.movie1.title = 'Teste'; - aqui n muda por causa do readonly
  console.log(movies);
}

//movies.movie1.title = 'Teste'; // aqui consegue mudar
showMovies(movies);
