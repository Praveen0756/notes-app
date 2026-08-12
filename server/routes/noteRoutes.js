import express from "express";
import {
  createNote,
  deleteNote,
  getAllNotes,
  getArchivedNotes,
  getSingleNote,
  searchNotes,
  toggleArchiveNote,
  togglePinNote,
  updateNote,
} from "../controllers/noteController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createNote);

router.get("/", protect, getAllNotes);
router.get("/archive", protect, getArchivedNotes);
router.get("/search", protect, searchNotes);
router.get("/:id", protect, getSingleNote);

router.put("/:id", protect, updateNote);

router.patch("/:id/pin", protect, togglePinNote);
router.patch("/:id/archive", protect, toggleArchiveNote);

router.delete("/:id", protect, deleteNote);

export default router;
