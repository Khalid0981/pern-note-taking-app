import { updateNote as updatedNoteInDB} from "../models/Note.js"

const updateNote = async (req, res) => {
    try {
        const { id } = req.params;
        const {title, content} = req.body
        const updatedNote = await updatedNoteInDB(id, title, content);

        if(!updatedNote) return res.status(404).json({message : "Note not found"})

        res.status(200).json(updatedNote)
    } catch (error) {
        console.error("Error in updateNote controller", error)
        res.status(500).json({message : "Failed to update note"})
    }
}

export default updateNote;