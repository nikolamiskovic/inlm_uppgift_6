function AddMovieForm({
    addMovie,
    title,
    setTitle,
    rating,
    setRating
  }) {
    return (
      <form onSubmit={addMovie}>
        <div className="mb-3">
          <label className="form-label">Titel:</label>
  
          <input
            type="text"
            className="form-control"
            placeholder="Titel här..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
  
        <div className="mb-3">
          <label className="form-label">Betyg:</label>
  
          <select
            className="form-select"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            <option value="">Välj betyg här...</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>
        </div>
  
        <button className="btn btn-success">
          Spara film
        </button>
      </form>
    )
  }
  
  export default AddMovieForm