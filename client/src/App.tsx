import { useEffect, useState } from "react";

interface Movie {
  _id: string;
  title: string;
  director: string;
  year: number;
  genre: string;
  duration: number;
  poster?: string;
  description?: string;
}

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);

  const [title, setTitle] = useState("");
  const [director, setDirector] = useState("");
  const [year, setYear] = useState<number | "">("");
  const [genre, setGenre] = useState("");
  const [duration, setDuration] = useState<number | "">("");
  const [poster, setPoster] = useState("");
  const [description, setDescription] = useState("");
  // Pour filtrer la liste affichée
  const [genreFilter, setGenreFilter] = useState(""); 

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);

  const fetchMovies = () => {
    let url = `http://localhost:3000/api/movies?`;

    if (search) url += `title=${encodeURIComponent(search)}&`;
    if (genre) url += `genre=${encodeURIComponent(genre)}&`;
    if (sort) url += `sort=${encodeURIComponent(sort)}&`;

    fetch(url)
      .then((res) => res.json())
      .then((data: Movie[]) => setMovies(data))
      .catch((err) => console.error("Erreur API :", err));
      
  };

  useEffect(() => {
    fetchMovies();
  }, [search, genre, sort]);

  const handleAddMovie = () => {
    const newMovie = { title, director, year, genre, duration, poster, description };
    fetch("http://localhost:3000/api/movies", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newMovie),
    })

      .then(() => {
        resetForm();
        fetchMovies();
        console.log("ADD CLICK");

      })
      .catch((err) => console.error(err));
  };

  const handleUpdateMovie = () => {
    if (!editingId) return;

    fetch(`http://localhost:3000/api/movies/${editingId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, director, year, genre, duration, poster, description }),
    })
      .then(() => {
        resetForm();
        fetchMovies();
      })
      .catch((err) => console.error(err));
  };

  const handleDeleteMovie = (id: string) => {
    fetch(`http://localhost:3000/api/movies/${id}`, {
      method: "DELETE",
    })
      .then(() => fetchMovies())
      .catch((err) => console.error(err));
  };

  const startEditing = (movie: Movie) => {
    setEditingId(movie._id);
    setTitle(movie.title);
    setDirector(movie.director);
    setYear(movie.year);
    setGenre(movie.genre);
    setDuration(movie.duration);
    setPoster(movie.poster || "");
    setDescription(movie.description || "");
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setDirector("");
    setYear("");
    setGenre("");
    setDuration("");
    setPoster("");
    setDescription("");
  };

  return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h1>Gestionnaire de Films</h1>

        <h2>{editingId ? "Modifier un film" : "Ajouter un film"}</h2>

        <input
          type="text"
          placeholder="Titre"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ margin: "5px" }}
        />
        <br />
        <input
          type="text"
          placeholder="Réalisateur"
          value={director}
          onChange={(e) => setDirector(e.target.value)}
          style={{ margin: "5px" }}
        />
        <br />
        <input
          type="number"
          placeholder="Année"
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          style={{ margin: "5px" }}
        />
        <br />
        <input
          type="text"
          placeholder="Genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          style={{ margin: "5px" }}
        />
        <br />
        <input
          type="number"
          placeholder="Durée (min)"
          value={duration}
          onChange={(e) => setDuration(Number(e.target.value))}
          style={{ margin: "5px" }}
        />
        <br />
        <input
          type="text"
          placeholder="Poster URL"
          value={poster}
          onChange={(e) => setPoster(e.target.value)}
          style={{ margin: "5px" }}
        />
        <br />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ margin: "5px", width: "300px", height: "80px" }}
        />
        <br />

        {editingId ? (
          <>
            <button onClick={handleUpdateMovie} style={{ margin: "5px" }}>Modifier</button>
            <button onClick={resetForm} style={{ margin: "5px" }}>Annuler</button>
          </>
        ) : (
          <button onClick={handleAddMovie} style={{ margin: "5px" }}>Ajouter</button>
        )}

        <hr style={{ margin: "20px 0" }} />

        <div style={{ display: "flex", gap: "10px", justifyContent: "center", marginBottom: "20px" }}>
          <input
            type="text"
            placeholder="Rechercher un film..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select value={genre} onChange={(e) => setGenre(e.target.value)}>
            <option value="">Tous les genres</option>
            <option value="Action">Action</option>
            <option value="Drama">Drama</option>
            <option value="Comedy">Comédie</option>
            <option value="Sci-Fi">Science-Fiction</option>
          </select>

          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="">Aucun tri</option>
            <option value="year">Plus récents</option>
          </select>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
          {movies.map((movie) => (
            <div
              key={movie._id}
              style={{
                border: "1px solid #ccc",
                borderRadius: "8px",
                padding: "10px",
                margin: "10px",
                width: "220px",
                boxShadow: "2px 2px 5px rgba(0,0,0,0.2)"
              }}
            >
              {movie.poster && (
                <img
                  src={movie.poster}
                  alt={movie.title}
                  style={{ width: "100%", borderRadius: "4px" }}
                />
              )}
              <h3>{movie.title}</h3>
              <p>{movie.year} — {movie.genre}</p>
              <p style={{ height: "40px", overflow: "hidden" }}>{movie.description}</p>
              <button
                onClick={() => handleDeleteMovie(movie._id)}
                style={{ color: "white", backgroundColor: "red", marginRight: "5px" }}
              >
                Supprimer
              </button>
              <button onClick={() => startEditing(movie)}>Modifier</button>
            </div>
          ))}
        </div>
      </div>
    );

}

export default App;
