import { updateNote as updateNoteInDB } from "../models/Note.js";
import { parseNoteId, validateNoteInput } from "../utils/validation.js";

const updateNote = async (req, res) => {
    try {
        const id = parseNoteId(req.params.id);
        if (id === null) {
            return res.status(400).json({ message: "Invalid note ID" });
        }

        const { title, content, error } = validateNoteInput(req.body);
        if (error) {
            return res.status(400).json({ message: error });
        }

        const updatedNote = await updateNoteInDB(id, req.user._id, title, content);
        if (!updatedNote) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json(updatedNote);
    } catch (error) {
        console.error("Error in updateNote controller:", error);
        res.status(500).json({ message: "Failed to update note" });
    }
};

export default updateNote;
