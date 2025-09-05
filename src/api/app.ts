import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();

const app = express();
app.use(cors());

app.get("/api/places", async (req, res) => {
  const { query, city } = req.query;

  if (!query || !city) {
    return res.status(400).json({ error: "query and city are required" });
  }

  try {
    const url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${query}+${city}&key=${process.env.GOOGLE_MAPS_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch places" });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
