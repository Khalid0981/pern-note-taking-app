import { getAllNotes as getAllNotesFromDB } from "../models/Note.js";

const getAllNotes = async (req, res) => {
    try {
        const notes = await getAllNotesFromDB(req.user._id);
        res.status(200).json(notes);
    } catch (error) {
        console.error("Error in getAllNotes controller:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

export default getAllNotes;
