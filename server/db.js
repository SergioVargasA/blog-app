import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "blog_db",
});

// Initialize database table and seed data
export async function initializeDatabase() {
  const client = await pool.connect();
  try {
    // Create posts table if it doesn't exist
    await client.query(`
      CREATE TABLE IF NOT EXISTS posts (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        content TEXT NOT NULL,
        author VARCHAR(100) NOT NULL,
        date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Check if table is empty and seed with initial data
    const result = await client.query("SELECT COUNT(*) FROM posts");
    if (parseInt(result.rows[0].count) === 0) {
      const seedPosts = [
        {
          title: "My SHPE 2025 National Conference Experience",
          content:
            "Attending the SHPE 2025 National Conference gave me the chance to step into a space where career growth, community, and technical curiosity all came together. Throughout the conference, I connected with recruiters, met students from other universities, and spent time with members of my own chapter, which helped me better understand how others are navigating similar paths in tech.\n\nI attended several workshops and took detailed notes on different companies, industries, and engineering cultures. Rather than focusing only on roles, I paid attention to how teams described their values, work environments, and the impact of what they build. That perspective helped me think more intentionally about the kinds of teams and problems I want to work on.\n\nI also attended a post-graduate networking event where undergraduates were welcomed. Being one of the few underclassmen in the room encouraged me to ask questions, listen closely, and learn from people further along in their careers. Conversations with recruiters and professionals at SHPE helped me gain insight into expectations within the industry and reinforced my confidence in continuing to pursue opportunities in tech.",
          author: "Sergio Vargas Aguilar",
          date: "2026-01-30T12:00:00Z",
        },
        {
          title: "Deftones as My First Concert",
          content:
            "Seeing Deftones live as my first concert was an experience I didn't fully know how to prepare for. The atmosphere, volume, and crowd energy made the music feel completely different from listening on my own.\n\nOne moment that stood out was hearing them play \"Rosemary.\" It's always been one of my favorite songs, and hearing it live gave it a weight and intensity that didn't come through the same way through headphones. That moment made the experience feel more personal and memorable.\n\nAs a first concert, it set a high bar and showed me why live music is something you have to experience in person.",
          author: "Sergio Vargas Aguilar",
          date: "2026-01-30T12:00:00Z",
        },
        {
          title: "Hello 👋🏽",
          content:
            "Hi, welcome. This blog website is a place for thoughts and experiences!",
          author: "Sergio Vargas Aguilar",
          date: "2026-01-30T12:00:00Z",
        },
      ];

      for (const post of seedPosts) {
        await client.query(
          "INSERT INTO posts (title, content, author, date) VALUES ($1, $2, $3, $4)",
          [post.title, post.content, post.author, post.date]
        );
      }
      console.log("Database seeded with initial posts");
    }

    console.log("Database initialized successfully");
  } finally {
    client.release();
  }
}

export default pool;
