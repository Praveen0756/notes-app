import mongoose from "mongoose";
import Note from "../models/Note.js";
import ApiError from "../utils/ApiError.js";

export const findUserNote = async (noteId, userId) => {
  if (!mongoose.Types.ObjectId.isValid(noteId)) {
    throw new ApiError(400, "Invalid note ID");
  }

  const note = await Note.findOne({
    _id: noteId,
    owner: userId,
  });

  if (!note) {
    throw new ApiError(404, "Note not found");
  }

  return note;
};
