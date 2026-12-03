import { useState } from "react";

// return logo and if good or evil afilliation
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


function MovieCard({ movie, likes, dislikes, onMore, onLike, onDislike }) {
  const [hovered, setHovered] = useState(false);
  const { logo, isGood } = getAffiliationInfo(movie.best_character.affiliation);

  return (
    <div className="col-12 col-sm-6 col-md-4 mb-4">
      <div
        className="card h-100"
        onMouseEnter={() => setHovered( true )}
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
          <img
            src={`/images/${movie.poster}`}
            className="card-img-top movie-poster"
            alt={movie.title}
          />
        )}

        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{movie.title}</h5>
          <h6 className="card-subtitle mb-3 text-body-secondary">
            {movie.year}
          </h6>

          <div className="mt-auto d-flex align-items-center justify-content-between">
            <button
              type="button"
              className="btn btn-link p-0 text-decoration-none"
              onClick={() => onMore(movie)}
            >
              More...
            </button>

            <div className="d-flex align-items-center gap-2">

              <button
                type="button"
                className="btn btn-sm btn-outline-success"
                onClick={() => onLike(movie.episode)}
              >
                Like ({likes})
              </button>

              <button
                type="button"
                className="btn btn-sm btn-outline-danger"
                onClick={() => onDislike(movie.episode)}
              >
                Dislike ({dislikes})
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
