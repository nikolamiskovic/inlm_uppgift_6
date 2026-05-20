function MovieItem({ movie, removeMovie, index }) {
    return (
    <li className="list-group-item d-flex align-items-center">
        <span className="me-auto">
        {movie.title}
        </span>  
    <span>
    {[...Array(Number(movie.rating))].map((_, i) => (
        <img
        key={i}
        src="/images/star.png"
        alt="star"
        width="20"
        />
        ))}
    </span>
  
    <button
    className="btn btn-danger btn-sm ms-3"
    onClick={() => removeMovie(index)}
    >
    Ta bort
    </button>
      </li>
    )
  }
  
  export default MovieItem