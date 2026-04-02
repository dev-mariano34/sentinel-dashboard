import cors from "cors";
import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import alertRoutes from "./routes/alertRoutes.js";

// Configuración de variables de entorno
dotenv.config();

// Conexión a base de datos
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use("/api/alerts", alertRoutes);

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("API funcionando ");
});

// Puerto
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Arrancando servidor en http://localhost:${PORT}`);
});