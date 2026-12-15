import express from "express";
import cors from "cors";
import { pool } from "./database";

const app = express(); // This creates our Express application
const PORT = process.env.API_PORT || 4000; // This is the port our server will listen on

app.use(cors());

type Article = {
  id: number;
    title: string;
  body: string;
  category: string;

}
app.get("/articles", async (req, res) => {
  try {
    // This is the same SQL query you used in Lesson 1
    const [rows] = await pool.execute("SELECT * FROM articles");
    const articles = rows as Article[]; // Type the result for clarity

    // Return the users array to the frontend
    res.json(articles);
  } catch (error) {
    console.error("Database query error:", error);
    res.status(500).json({
      error: "Failed to fetch articles",
    });
  }
});

// This defines a GET route for the root URL ('/')
app.get("/", (req, res) => {
  // req (the request) contains information about the incoming request (URL, query params, etc.)
  // res (the response) is used to send data back to the client
  res.json({ message: "Hello world!" }); // This sends a JSON response to the client
});

app.get("/articles", (req, res) => {

  res.json([
    {
        title: "Hello"
    }
  ]
    
  ); 
});

// This starts the server and listens for incoming requests
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});