import { deleteNote as deleteNoteFromDB } from "../models/Note.js";
import { parseNoteId } from "../utils/validation.js";

const deleteNote = async (req, res) => {
    try {
        const id = parseNoteId(req.params.id);
        if (id === null) {
            return res.status(400).json({ message: "Invalid note ID" });
        }

        const deletedNote = await deleteNoteFromDB(id, req.user._id);
        if (!deletedNote) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json(deletedNote);
    } catch (error) {
        console.error("Error in deleteNote controller:", error);
        res.status(500).json({ message: "Failed to delete note" });
    }
};

export default deleteNote;
