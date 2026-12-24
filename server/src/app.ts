// Configuramos Express y la ruta de comprobación
import express from "express";
import healthRoutes from "./routes/healthRoutes.js";
import listRoutes from "./routes/listRoutes.js";

const app = express();

app.use(express.json());

app.use("/api/v1", healthRoutes);

app.use("/api/v1", listRoutes);

export default app;