import express from "express";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";
import taskRoutes from "./routes/taskRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "20kb" }));
app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/tasks", taskRoutes);

const here = path.dirname(fileURLToPath(import.meta.url));
const distPath = path.resolve(here, "../../client/dist");
app.use(express.static(distPath));
app.use(notFound);
app.use(errorHandler);

export default app;
