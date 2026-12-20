import { getNoteById as getNoteByIdFromDB } from "../models/Note.js";
import { parseNoteId } from "../utils/validation.js";

const getNoteById = async (req, res) => {
    try {
        const id = parseNoteId(req.params.id);
        if (id === null) {
            return res.status(400).json({ message: "Invalid note ID" });
        }

        const note = await getNoteByIdFromDB(id, req.user._id);
        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json(note);
    } catch (error) {
        console.error("Error in getNoteById controller:", error);
        res.status(500).json({ message: "Failed to fetch note" });
    }
};

export default getNoteById;
