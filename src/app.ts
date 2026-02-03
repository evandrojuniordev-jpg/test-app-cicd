import express from "express";
import healthRoutes from "./routes/health.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/health", healthRoutes);

// Error handler (must be last)
app.use(errorHandler);

export default app;
