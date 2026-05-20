import MovieItem from './MovieItem'

function MovieList({ movies, removeMovie }) {
  return (
    <ul className="list-group mt-3">
      {movies.map((movie, index) => (
        <MovieItem
          key={index}
          movie={movie}
          index={index}
          removeMovie={removeMovie}
        />
      ))}
    </ul>
  )
}

export default MovieList