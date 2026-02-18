// src/server.ts
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import movieRoutes from "./routes/movie.routes";
import { connectDB } from "./config/database";

// Charger les variables d'environnement
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Connexion à MongoDB
connectDB()
  .then(() => console.log("MongoDB connecté"))
  .catch((err) => {
    console.error("Erreur MongoDB:", err);
    process.exit(1); // stop le serveur si MongoDB ne se connecte pas
  });

// Routes
app.use("/api/movies", movieRoutes);

// Route test racine
app.get("/", (req, res) => {
  res.send("API Cinema fonctionne !");
});

// Lancement serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});
