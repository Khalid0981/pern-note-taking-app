import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";

import authRoutes from "./src/routes/authRoutes.js";
import notesRoutes from "./src/routes/notesRoutes.js";
import connectDB, { pool } from "./src/db/database.js";

const app = express();
const port = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === "production";

const allowedOrigins = (process.env.CLIENT_URL || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

if (!isProduction) {
    allowedOrigins.push("http://localhost:5173", "http://127.0.0.1:5173");
} else if (allowedOrigins.length === 0) {
    console.warn("CLIENT_URL is not set; cross-origin browser requests will be blocked.");
}

app.disable("x-powered-by");
app.use(helmet());
app.use(
    cors({
        origin: (origin, callback) => {
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }
            return callback(new Error("Not allowed by CORS"));
        },
    })
);
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", async (req, res) => {
    try {
        await pool.query("SELECT 1");
        res.status(200).json({ status: "ok" });
    } catch (error) {
        console.error("Health check failed:", error.message);
        res.status(503).json({ status: "error", message: "Database unavailable" });
    }
});

app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRoutes);

app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ message: "Invalid JSON payload" });
    }
    if (err.type === "entity.too.large") {
        return res.status(413).json({ message: "Request payload too large" });
    }
    if (err.message === "Not allowed by CORS") {
        return res.status(403).json({ message: "Origin not allowed by CORS" });
    }
    console.error("Unhandled error:", err);
    res.status(500).json({ message: "Internal Server Error" });
});

let server;

const shutdown = (signal) => {
    console.log(`${signal} received, shutting down gracefully...`);
    const forceExit = setTimeout(() => {
        console.error("Forced shutdown after timeout");
        process.exit(1);
    }, 10000);
    forceExit.unref();

    const closePool = () =>
        pool
            .end()
            .catch((err) => console.error("Error closing database pool:", err))
            .finally(() => process.exit(0));

    if (server) {
        server.close(closePool);
    } else {
        closePool();
    }
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

connectDB()
    .then(() => {
        server = app.listen(port, () => {
            console.log(`Server listening on port: ${port}`);
        });
    })
    .catch((error) => {
        console.error("Server startup failed:", error);
        process.exit(1);
    });
