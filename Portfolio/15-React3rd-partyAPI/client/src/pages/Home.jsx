import { useEffect, useState } from "react";
import { Container, Row, Alert } from "react-bootstrap";
import MovieCard from "../components/MovieCard.jsx";

function Home() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  // load movies from backend
  useEffect(() => {
    fetch("/api/movies")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Could not load movies");
        }
        return res.json();
      })
      .then((data) => setMovies( data ))
      .catch((err) => setError(err.message));
  }, []);


  async function handleLike(episode) {
    const res = await fetch(`/api/movies/${episode}/like`, { method: "POST" });
    if (!res.ok) {
      return;
    }
    const updated = await res.json();
    setMovies((prev) =>
      prev.map((m) =>
        m.episode === episode
          ? {
              ...m,

              likes: updated.likes,
              dislikes: updated.dislikes,
            }
          : m
      )
    );
  }

  async function handleDislike(episode) {
    const res = await fetch(`/api/movies/${episode}/dislike`, {
      method: "POST",
    });

    if (!res.ok) {
      return;
    }

    const updated = await res.json();
    setMovies((prev) =>
      prev.map((m) =>
        m.episode === episode
          ? { ...m, likes: updated.likes, dislikes: updated.dislikes }
          : m
      )
    );
  }

  return (
    <Container className="py-4">
      <h1 className="mb-4">Star Wars Movies</h1>

      {error && <Alert variant="danger">{error}</Alert>}

      <Row>
        {movies.map((movie) => (
          <MovieCard
            key={movie.episode}
            movie={movie}
            onLike={handleLike}
            onDislike={handleDislike}
          />
        ))}
      </Row>
    </Container>
  );
}

export default Home;
