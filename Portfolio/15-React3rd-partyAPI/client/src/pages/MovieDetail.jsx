import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Row, Col, Card, Form, Button, Alert } from "react-bootstrap";

// fix obi wan extension (its jpg in images folder)
function getCharacterImage(filename) {
  if (filename === "Obi-wan_Kenobi.png") {
    return "/images/Obi-wan_Kenobi.jpg";
  }
  return `/images/${filename}`;
}


function MovieDetail() {
  const { episode } = useParams();
  const [movie, setMovie] = useState(null);
  const [comments, setComments] = useState([]);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/movies/${episode}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Movie not found");
        }
        return res.json();
      })
      .then((data) => setMovie(data))
      .catch((err) => setError(err.message));

    fetch(`/api/movies/${episode}/comments`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Could not load comments");
        }
        return res.json();
      })
      .then((data) => setComments(data))
      .catch(() => setComments([]));
  }, [episode]);

  // send new coment to backend
  async function handleSubmit( e ) {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) {
      return;
    }

    const res = await fetch(`/api/movies/${episode}/comments`, {
      method: "POST",

      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim(), comment: comment.trim() }),

    });

    if (!res.ok) {
      setError("Could not save comment. Make sure MongoDB is running.");
      return;
    }

    const saved = await res.json();
    setComments((prev) => [...prev, saved]);

    setName("");
    setComment("");
    setError("");
  }

  if (error && !movie) {
    return (
      <Container className="py-4">
        <Alert variant="danger">{error}</Alert>
        <Link to="/" className="btn btn-secondary">
          Back to Movies
        </Link>
      </Container>
    );
  }

  if (!movie) {
    return (
      <Container className="py-4">
        <p>Loading...</p>
      </Container>
    );
  }

  const character = movie.best_character;
  const isGood =
    character.affiliation === "Jedi" || character.affiliation === "Rebellion";

  return (
    <Container className="py-4">
      <div className="mb-3">
        <Link to="/" className="btn btn-outline-secondary btn-sm">
          Back to Movies
        </Link>
      </div>

      <h1 className="mb-1">{movie.title}</h1>
      <p className="text-muted mb-4">{movie.year}</p>

      <Card className="mb-4">
        <Card.Body>
          <Row className="align-items-center">
            <Col md={5} className="mb-3 mb-md-0 text-center">
              <img
                src={getCharacterImage(character.image)}
                alt={character.name}
                className="character-img rounded"
              />
            </Col>
            <Col md={7}>
              <h3 className="mb-1">{character.name}</h3>
              <p
                className={
                  isGood ? "text-primary fw-semibold" : "text-danger fw-semibold"
                }
              >
                {character.affiliation}
              </p>
              <p>{character.bio}</p>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      <Card className="mb-5">
        <Card.Body>
          <h4 className="mb-3">Comments</h4>

          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={handleSubmit} className="mb-4">
            <Form.Group className="mb-3" controlId="comment-name">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="comment-text">
              <Form.Label>Comment</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
              />
            </Form.Group>

            <Button type="submit" variant="primary">
              Add Comment
            </Button>
          </Form>

          {comments.length === 0 ? (
            <p className="text-muted mb-0">No comments yet.</p>
          ) : (
            comments.map((item, index) => (
              <div key={item._id || index} className="border-top pt-3 mt-3">
                <h6 className="mb-1">{item.name}</h6>
                <p className="mb-0">{item.comment}</p>
              </div>
            ))
          )}
        </Card.Body>
      </Card>
    </Container>
  );
}

export default MovieDetail;
