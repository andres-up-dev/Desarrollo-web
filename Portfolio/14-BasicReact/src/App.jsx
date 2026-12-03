import { useState } from "react";
import sw from "./data.js";
import MovieCard from "./components/MovieCard.jsx";
import MovieDetail from "./components/MovieDetail.jsx";

// initalize likes and dislikes for each movie
function createInitialVotes() {
  const initial = {};
  for (let i = 0; i < sw.length; i++) {
    initial[sw[i].episode] = { likes: 0, dislikes: 0 };
  }
  return initial;
}


function App() {
  const [selectedEpisode, setSelectedEpisode] = useState(null);
  const [votes, setVotes] = useState(createInitialVotes);
  const [commentsByEpisode, setCommentsByEpisode] = useState({});

  function handleLike( episode ) {
    setVotes((prev) => ({
      ...prev,
      [episode]: {

        likes: prev[episode].likes + 1,
        dislikes: prev[episode].dislikes,
      },

    }));
  }

  function handleDislike(episode) {
    setVotes((prev) => ({
      ...prev,
      [episode]: {
        likes: prev[episode].likes,

        dislikes: prev[episode].dislikes + 1,
      },
    }));
  }


  // saves comment only for this sesion
  function handleAddComment(episode, name, comment) {
    setCommentsByEpisode((prev) => {
      const current = prev[episode] || [];
      return {
        ...prev,
        [episode]: [...current, { name, comment }],
      };
    });
  }

  const selectedMovie = sw.find((m) => m.episode === selectedEpisode) || null;
  const selectedComments = selectedEpisode
    ? commentsByEpisode[selectedEpisode] || []
    : [];

  return (
    <div className="container py-4">
      <h1 className="mb-4">Star Wars Movies</h1>

      <div className="row">

        {sw.map((movie) => (
          <MovieCard
            key={movie.episode}
            movie={movie}

            likes={votes[movie.episode].likes}
            dislikes={votes[movie.episode].dislikes}
            onMore={(m) => setSelectedEpisode(m.episode)}
            onLike={handleLike}
            onDislike={handleDislike}
          />
        ))}

      </div>

      <MovieDetail
        movie={selectedMovie}
        comments={selectedComments}
        onAddComment={handleAddComment}
      />
    </div>
  );
}

export default App;
