import express from "express";
import getAllNotes from "../controllers/getAllNotes.js";
import getNoteById from "../controllers/getNoteById.js";
import createNote from "../controllers/createNote.js";
import updateNote from "../controllers/updateNote.js";
import deleteNote from "../controllers/deleteNote.js";
import requireAuth from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(requireAuth);

router.get("/", getAllNotes);
router.get("/:id", getNoteById);
router.post("/", createNote);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);

export default router;
