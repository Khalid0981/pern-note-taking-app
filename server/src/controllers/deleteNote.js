import { deleteNote as deletedNoteFromDB } from "../models/Note.js"

const deleteNote = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedNote = await deletedNoteFromDB(id)

        if(!deletedNote) return res.status(404).json({message : "Note not Found"})
        res.status(200).json(deletedNote)

    } catch (error) {
        console.error("Error in deleteNote controller", error)
        res.status(500).json({message : "Failed to delete note"})
    }
}

export default deleteNote;