import { createNote as createNoteInDB } from "../models/Note.js"

const createNote = async (req, res) => {
    try {
        const {title, content} = req.body;

        const savedNote = await createNoteInDB(title, content);

        res.status(201).json(savedNote)

    } catch (error) {
        console.error("Error in createNote controller", error)
        res.status(500).json({
            message : "Internal Server Error"
        });
    }
};

export default createNote;