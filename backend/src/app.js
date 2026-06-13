import express from "express";
import noteRoutes from "./routes/noteRoutes.js";
import { limiter } from "./middleware/rateLimiter.js";
import cors from "cors";


const app = express();

app.use(express.json());

// ✅ UNIVERSAL CORS (DEV MODE)
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));


app.use(limiter);

app.use("/api/notes", noteRoutes);

export default app;