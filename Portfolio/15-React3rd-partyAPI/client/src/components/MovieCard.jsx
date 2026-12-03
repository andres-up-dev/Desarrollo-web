import { useState } from "react";
import { Card, Button, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

// map character afilliation to logo and color
function getAffiliationInfo(affiliation) {
  if (affiliation === "Jedi") {
    return { logo: "jedi.png", isGood: true };
  }
  if (affiliation === "Rebellion") {
    return { logo: "rebel.png", isGood: true };
  }
  if (affiliation === "Sith") {
    return { logo: "sith.png", isGood: false };
  }
  return { logo: "empire.png", isGood: false };
}


function MovieCard({ movie, onLike, onDislike }) {
  const [hovered, setHovered] = useState(false);
  const { logo, isGood } = getAffiliationInfo( movie.best_character.affiliation );

  return (
    <Col xs={12} sm={6} md={4} className="mb-4">
      <Card
        className="h-100"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {hovered ? (
          <div
            className={`affiliation-box ${
              isGood ? "affiliation-good" : "affiliation-evil"
            }`}
          >
            <img
              src={`/images/${logo}`}
              alt={movie.best_character.affiliation}
            />
          </div>
        ) : (
          <Card.Img
            variant="top"
            src={`/images/${movie.poster}`}
            alt={movie.title}
            className="movie-poster"
          />
        )}

        <Card.Body className="d-flex flex-column">
          <Card.Title>{movie.title}</Card.Title>
          <Card.Subtitle className="mb-3 text-muted">{movie.year}</Card.Subtitle>

          <div className="mt-auto d-flex align-items-center justify-content-between">
            <Link
              to={`/movie/${movie.episode}`}
              className="text-decoration-none"
            >
              More...
            </Link>

            <div className="d-flex align-items-center gap-2">
              <Button
                variant="outline-success"
                size="sm"
                onClick={() => onLike(movie.episode)}
              >
                Like ({movie.likes})
              </Button>
              <Button
                variant="outline-danger"
                size="sm"
                onClick={() => onDislike(movie.episode)}
              >
                Dislike ({movie.dislikes})
              </Button>
            </div>
          </div>
        </Card.Body>
      </Card>
    </Col>
  );
}

export default MovieCard;
