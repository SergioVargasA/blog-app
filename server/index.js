import express from "express";
import cors from "cors";
import pool, { initializeDatabase } from "./db.js";

const app = express();
const port = 4000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize database on startup
initializeDatabase().catch(console.error);

// GET All posts
app.get("/posts", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM posts ORDER BY date DESC");
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching posts:", error);
    res.status(500).json({ message: "Error fetching posts" });
  }
});

// GET a specific post by id
app.get("/posts/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const result = await pool.query("SELECT * FROM posts WHERE id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Sorry cant find the item" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error fetching post:", error);
    res.status(500).json({ message: "Error fetching post" });
  }
});

// POST a new post
app.post("/posts", async (req, res) => {
  try {
    const { title, content, author } = req.body;
    const result = await pool.query(
      "INSERT INTO posts (title, content, author, date) VALUES ($1, $2, $3, NOW()) RETURNING *",
      [title, content, author]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error creating post:", error);
    res.status(500).json({ message: "Error creating post" });
  }
});

// PATCH a post when you just want to update one parameter
app.patch("/posts/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    // First check if post exists
    const existingPost = await pool.query(
      "SELECT * FROM posts WHERE id = $1",
      [id]
    );

    if (existingPost.rows.length === 0) {
      return res.status(404).json({ message: "Post not found" });
    }

    const current = existingPost.rows[0];
    const title = req.body.title || current.title;
    const content = req.body.content || current.content;
    const author = req.body.author || current.author;

    const result = await pool.query(
      "UPDATE posts SET title = $1, content = $2, author = $3 WHERE id = $4 RETURNING *",
      [title, content, author, id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error updating post:", error);
    res.status(500).json({ message: "Error updating post" });
  }
});

// DELETE a specific post by providing the post id
app.delete("/posts/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const result = await pool.query(
      "DELETE FROM posts WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: `Post with id ${id} not found` });
    }

    res.json({ message: "Post has been deleted" });
  } catch (error) {
    console.error("Error deleting post:", error);
    res.status(500).json({ message: "Error deleting post" });
  }
});

app.listen(port, () => {
  console.log(`API is running at http://localhost:${port}`);
});
