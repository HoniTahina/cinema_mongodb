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

  const [editingId, setEditingId] = useState<string | null>(null);

  const fetchMovies = () => {
    fetch("http://localhost:3000/api/movies")
      .then((res) => res.json())
      .then((data: Movie[]) => setMovies(data))
      .catch((err) => console.error("Erreur API :", err));
  };

  useEffect(() => {
    fetchMovies();
  }, []);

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
    <div style={{textAlign: "center", padding: "20px", marginTop: "-50px"}}>
      <h1>Gestionnaire de Films</h1>

      <h2>{editingId ? "Modifier un film" : "Ajouter un film"}</h2>

      <input
        type="text"
        placeholder="Titre"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />

      <input
        type="text"
        placeholder="Réalisateur"
        value={director}
        onChange={(e) => setDirector(e.target.value)}
      />

      <br />

      <input
        type="number"
        placeholder="Année"
        value={year}
        onChange={(e) => setYear(Number(e.target.value))}
      />

      <br />

      <input
        type="text"
        placeholder="Genre"
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
      />

      <br />

      <input
        type="number"
        placeholder="Durée (min)"
        value={duration}
        onChange={(e) => setDuration(Number(e.target.value))}
      />

      <br />

      <input
        type="text"
        placeholder="URL de l'affiche"
        value={poster}
        onChange={(e) => setPoster(e.target.value)}
      />

      <br />
      
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br />

      {editingId ? (
        <>
          <button onClick={handleUpdateMovie}>Modifier</button>
          <button onClick={resetForm}>Annuler</button>
        </>
      ) : (
        <button onClick={handleAddMovie}>Ajouter</button>
      )}

      <hr />
      <ul>
        {movies.map((movie) => (
          <li key={movie._id}>
            {movie.poster && <img src={movie.poster} alt={movie.title} style={{width: "100px", height: "150px"}} />}
            <strong>{movie.title}</strong> — {movie.director} ({movie.year}) [{movie.genre}, {movie.duration} min]
            <p>{movie.description}</p>
            <br />
            <button onClick={() => startEditing(movie)}>Modifier</button>
            <button onClick={() => handleDeleteMovie(movie._id)}>Supprimer</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
