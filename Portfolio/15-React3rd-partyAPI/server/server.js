import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import sw from "./data.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/starwars";

app.use(cors());
app.use(express.json());
app.use("/images", express.static(path.join(__dirname, "public/images")));

// conect to mongo
mongoose
  .connect(MONGO_URL)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log("MongoDB connection error:", err.message));


const commentSchema = new mongoose.Schema({
  episode: { type: String, required: true },
  name: { type: String, required: true },
  comment: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const Comment = mongoose.model("Comment", commentSchema);

// keep likes/dislikes in memory
const votes = {};
for (let i = 0; i < sw.length; i++) {
  votes[sw[i].episode] = { likes: 0, dislikes: 0 };
}

function withVotes( movie ) {
  return {
    ...movie,

    likes: votes[movie.episode].likes,
    dislikes: votes[movie.episode].dislikes,

  };
}


app.get("/api/movies", (req, res) => {
  const list = sw.map(withVotes);
  res.json(list);
});

app.get("/api/movies/:episode", (req, res) => {
  const movie = sw.find((m) => m.episode === req.params.episode);
  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }
  res.json(withVotes(movie));
});

app.post("/api/movies/:episode/like", (req, res) => {
  const episode = req.params.episode;
  if (!votes[episode]) {
    return res.status(404).json({ error: "Movie not found" });
  }
  votes[episode].likes += 1;
  res.json(votes[episode]);
});

app.post("/api/movies/:episode/dislike", (req, res) => {
  const episode = req.params.episode;
  if (!votes[episode]) {
    return res.status(404).json({ error: "Movie not found" });
  }
  votes[episode].dislikes += 1;
  res.json(votes[episode]);
});

app.get("/api/movies/:episode/comments", async (req, res) => {
  try {
    const comments = await Comment.find({ episode: req.params.episode }).sort({
      createdAt: 1,
    });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: "Failed to load comments" });
  }
});

// save comment to mongo db
app.post("/api/movies/:episode/comments", async (req, res) => {
  const { name, comment } = req.body;
  if ( !name || !name.trim() || !comment || !comment.trim() ) {
    return res.status(400).json({ error: "Name and comment are required" });
  }

  const movie = sw.find((m) => m.episode === req.params.episode);
  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }

  try {

    const saved = await Comment.create({
      episode: req.params.episode,
      name: name.trim(),

      comment: comment.trim(),
    });
    res.status(201).json(saved);

  } catch (err) {
    res.status(500).json({ error: "Failed to save comment" });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
