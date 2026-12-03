import { useState } from "react";

// obi wan image in folder is jpg not png
function getCharacterImage(filename) {
  if (filename === "Obi-wan_Kenobi.png") {
    return "/images/Obi-wan_Kenobi.jpg";
  }
  return `/images/${filename}`;
}


function MovieDetail({ movie, comments, onAddComment }) {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");

  if (!movie) {
    return null;
  }

  const character = movie.best_character;
  const isGood =
    character.affiliation === "Jedi" || character.affiliation === "Rebellion";

  function handleSubmit( e ) {
    e.preventDefault();

    if (!name.trim() || !comment.trim()) {
      return;
    }

    onAddComment(movie.episode, name.trim(), comment.trim());
    setName("");

    setComment("");
  }

  return (
    <div className="mt-4">
      <div className="card mb-4">
        <div className="card-body">
          <div className="row align-items-center">
            <div className="col-md-5 mb-3 mb-md-0 text-center">
              <img
                src={getCharacterImage(character.image)}
                alt={character.name}
                className="character-img rounded"
              />
            </div>
            <div className="col-md-7">
              <h3 className="mb-1">{character.name}</h3>
              <p className={isGood ? "text-primary fw-semibold" : "text-danger fw-semibold"}>
                {character.affiliation}
              </p>
              <p>{character.bio}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card mb-5">
        <div className="card-body">
          <h4 className="mb-3">Comments</h4>

          <form onSubmit={handleSubmit} className="mb-4">
            <div className="mb-3">
              <label htmlFor="comment-name" className="form-label">
                Name
              </label>
              <input
                id="comment-name"
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="comment-text" className="form-label">
                Comment
              </label>
              <textarea
                id="comment-text"
                className="form-control"
                rows="3"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Add Comment
            </button>
          </form>

          {comments.length === 0 ? (
            <p className="text-body-secondary mb-0">No comments yet.</p>
          ) : (
            comments.map((item, index) => (
              <div key={index} className="border-top pt-3 mt-3">
                <h6 className="mb-1">{item.name}</h6>
                <p className="mb-0">{item.comment}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;
