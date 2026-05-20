import { useState } from 'react'
import AddMovieForm from './components/AddMovieForm'
import MovieList from './components/MovieList'

function App() {
  const [title, setTitle] = useState('')
  const [rating, setRating] = useState('')
  const [movies, setMovies] = useState([])

  function addMovie(e) {
    e.preventDefault()

    if (title === '') {
      alert('Du måste ange en titel')
      return
    }

    if (rating === '') {
      alert('Du måste ange ett betyg')
      return
    }

    const newMovie = {
      title: title,
      rating: rating
    }

    setMovies([...movies, newMovie])

    setTitle('')
    setRating('')
  }

  function removeMovie(indexToRemove) {
    const updatedMovies = movies.filter(
      (movie, index) => index !== indexToRemove
    )

    setMovies(updatedMovies)
  }

  function sortByTitle() {
    const sortedMovies = [...movies].sort((a, b) =>
      a.title.toLowerCase().localeCompare(b.title.toLowerCase())
    )
  
    setMovies(sortedMovies)
  }
  
  function sortByRating() {
    const sortedMovies = [...movies].sort(
      (a, b) => Number(b.rating) - Number(a.rating)
    )
  
    setMovies(sortedMovies)
  }

  return (
    <main className="container mt-4">
      <h1>Min filmlista</h1>

      <h2 className="mt-4">Lägg till en film</h2>

      <AddMovieForm
        addMovie={addMovie}
        title={title}
        setTitle={setTitle}
        rating={rating}
        setRating={setRating}
      />

      <div className="mt-4">
      <button
        type="button"
        className="btn btn-primary me-2"
        onClick={sortByTitle}
      >
        Sortera A-Ö
      </button>

      <button
        type="button"
        className="btn btn-warning"
        onClick={sortByRating}
      >
        Sortera efter betyg
      </button>
      </div>

      <h2 className="mt-5">Inlagda filmer</h2>

      <MovieList
        movies={movies}
        removeMovie={removeMovie}
      />
    </main>
  )
}

export default App