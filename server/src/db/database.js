import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
    connectionString : process.env.DATABASE_URL,
});

const connectDB = async () => {
    try {
        await pool.query("SELECT 1");
        console.log("PostgreSQL connected successfully");
    } catch (error) {
        console.error("PostgreSQL connection failed", error);
        throw error;
    }
}

export { pool };

export default connectDB;