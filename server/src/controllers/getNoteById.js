import { getNoteById as getNoteByIdFromDB } from "../models/Note.js";


const getNoteById = async (req, res) => {
    try {
        const { id } = req.params;
        const note = await getNoteByIdFromDB(id);

        if(!note) return res.status(404).json({message : "Note not found"})

        res.status(200).json(note)

    } catch (error) {
        console.error("Error in getNoteById controller", error)

        res.status(500).json({message : "Failed to fetch note by Id"})
    }
}

export default getNoteById;