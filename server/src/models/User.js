import { pool } from "../db/database.js";

const formatUser = (user) => {
    if (!user) return null;

    return {
        _id: user.id,
        name: user.name,
        email: user.email,
        createdAt: new Date(user.created_at).toISOString(),
    };
};

const createUser = async ({ name, email, passwordHash }) => {
    const result = await pool.query(
        `
        INSERT INTO users (name, email, password_hash)
        VALUES ($1, $2, $3)
        RETURNING id, name, email, created_at
        `,
        [name, email, passwordHash]
    );
    return formatUser(result.rows[0]);
};

const findUserByEmail = async (email) => {
    const result = await pool.query(
        `
        SELECT id, name, email, password_hash, created_at
        FROM users
        WHERE email = $1
        `,
        [email]
    );
    return result.rows[0] || null;
};

const findUserById = async (id) => {
    const result = await pool.query(
        `
        SELECT id, name, email, created_at
        FROM users
        WHERE id = $1
        `,
        [id]
    );
    return formatUser(result.rows[0]);
};

export {
    createUser,
    findUserByEmail,
    findUserById,
};
