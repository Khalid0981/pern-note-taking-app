import { pool } from "../db/database.js";

const formatNote = (note) => {
    if (!note) return null;

    return {
        _id: note.id,
        title: note.title,
        content: note.content,
        createdAt: new Date(note.created_at).toISOString(),
        updatedAt: new Date(note.updated_at).toISOString(),
    };
};

const createNote = async (userId, title, content) => {
    const result = await pool.query(
        `
        INSERT INTO notes (user_id, title, content)
        VALUES ($1, $2, $3)
        RETURNING *
        `,
        [userId, title, content]
    );
    return formatNote(result.rows[0]);
};

const getAllNotes = async (userId) => {
    const result = await pool.query(
        `
        SELECT *
        FROM notes
        WHERE user_id = $1
        ORDER BY created_at DESC
        `,
        [userId]
    );
    return result.rows.map(formatNote);
};

const getNoteById = async (id, userId) => {
    const result = await pool.query(
        `
        SELECT *
        FROM notes
        WHERE id = $1 AND user_id = $2
        `,
        [id, userId]
    );
    return formatNote(result.rows[0]);
};

const updateNote = async (id, userId, title, content) => {
    const result = await pool.query(
        `
        UPDATE notes
        SET
            title = $1,
            content = $2,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $3 AND user_id = $4
        RETURNING *
        `,
        [title, content, id, userId]
    );

    return formatNote(result.rows[0]);
};

const deleteNote = async (id, userId) => {
    const result = await pool.query(
        `
        DELETE FROM notes
        WHERE id = $1 AND user_id = $2
        RETURNING *
        `,
        [id, userId]
    );
    return formatNote(result.rows[0]);
};

export {
    createNote,
    getAllNotes,
    getNoteById,
    updateNote,
    deleteNote,
};
