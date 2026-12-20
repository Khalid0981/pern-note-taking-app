import pg from "pg";

const { Pool } = pg;

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new Error("DATABASE_URL environment variable is required");
}

const getSslConfig = (urlString) => {
    if (process.env.DB_SSL === "true") {
        return { rejectUnauthorized: false };
    }
    if (process.env.DB_SSL === "false") {
        return false;
    }
    if (process.env.NODE_ENV === "production") {
        try {
            const { hostname } = new URL(urlString);
            if (hostname !== "localhost" && hostname !== "127.0.0.1") {
                return { rejectUnauthorized: false };
            }
        } catch {
            // Fall through to pg defaults if connectionString isn't a standard URL
        }
    }
    return undefined;
};

const pool = new Pool({
    connectionString,
    ssl: getSslConfig(connectionString),
});

pool.on("error", (error) => {
    console.error("Unexpected PostgreSQL pool error:", error);
});

const connectDB = async () => {
    try {
        await pool.query("SELECT 1");
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                email VARCHAR(255) NOT NULL UNIQUE,
                password_hash TEXT NOT NULL,
                created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
            )
        `);
        await pool.query(`
            CREATE TABLE IF NOT EXISTS notes (
                id SERIAL PRIMARY KEY,
                user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                title VARCHAR(255) NOT NULL,
                content TEXT NOT NULL,
                created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
            )
        `);
        await pool.query(`
            ALTER TABLE notes
            ADD COLUMN IF NOT EXISTS user_id INTEGER REFERENCES users(id) ON DELETE CASCADE
        `);
        await pool.query(`
            CREATE INDEX IF NOT EXISTS idx_notes_user_id ON notes(user_id)
        `);
        console.log("PostgreSQL connected successfully");
    } catch (error) {
        console.error("PostgreSQL connection failed:", error);
        throw error;
    }
};

export { pool };
export default connectDB;
