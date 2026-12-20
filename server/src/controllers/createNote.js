import { createNote as createNoteInDB } from "../models/Note.js";
import { validateNoteInput } from "../utils/validation.js";

const createNote = async (req, res) => {
    try {
        const { title, content, error } = validateNoteInput(req.body);
        if (error) {
            return res.status(400).json({ message: error });
        }

        const savedNote = await createNoteInDB(req.user._id, title, content);
        res.status(201).json(savedNote);
    } catch (error) {
        console.error("Error in createNote controller:", error);
        res.status(500).json({ message: "Failed to create note" });
    }
};

export default createNote;
