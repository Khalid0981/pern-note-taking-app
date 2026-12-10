import { pool } from "../db/database.js"

const formatNote = (note) => {
    if (!note) return null;

    return {
        _id: note.id,
        title: note.title,
        content: note.content,
        createAt: new Date(note.created_at).toISOString(),
        updatedAt: new Date(note.updated_at).toISOString(),
    };
};
const createNote = async (title, content) => {
    const result = await pool.query(
        `
        INSERT INTO notes (title, content) 
        VALUES ($1, $2)
        RETURNING *
        `,
        [title, content]
    );
    return formatNote(result.rows[0]);
};

const getAllNotes = async () => {
    const result = await pool.query(
        `
        SELECT *
        FROM notes
        ORDER BY created_at DESC
       `
    );
    return result.rows.map(formatNote);
};

const getNoteById = async (id) => {
    const result = await pool.query(
        `
        SELECT * 
        FROM notes
        WHERE id = $1
        `,
        [id]
    );
    return formatNote(result.rows[0]);
};

const updateNote = async (id, title, content) => {
    const result = await pool.query(
        `
        UPDATE notes
        SET
        title = $1,
        content = $2,
        updated_at = CURRENT_TIMESTAMP
        WHERE id = $3
        RETURNING *
        `,
        [title, content, id]
    );

    return formatNote(result.rows[0]);
};

const deleteNote = async (id) => {
    const result = await pool.query(
        `
        DELETE FROM notes
        WHERE id = $1
        RETURNING *
        `,
        [id]
    );
    return formatNote(result.rows[0]);
};

export {
    createNote,
    getAllNotes,
    getNoteById,
    updateNote,
    deleteNote};