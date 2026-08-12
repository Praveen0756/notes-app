import Note from "../models/Note.js";
import asyncHandler from "../utils/asyncHandler.js";
import { findUserNote } from "../services/noteService.js";
import ApiResponse from "../utils/apiResponse.js";
import ApiError from "../utils/ApiError.js";

export const createNote = asyncHandler(async (req, res) => {
  const { title, content, tags } = req.body;

  // Validation
  if (!title || !content) {
    throw new ApiError(400, "Title and content are required");
  }

  // Create note
  const note = await Note.create({
    title,
    content,
    tags,
    owner: req.user._id,
  });

  res.status(201).json(new ApiResponse(201, "Note created successfully", note));
});

export const getAllNotes = asyncHandler(async (req, res) => {
  const notes = await Note.find({
    owner: req.user._id,
    isArchived: false,
  }).sort({
    isPinned: -1,
    updatedAt: -1,
  });

  res.status(200).json(
    new ApiResponse(200, "Notes fetched successfully", {
      count: notes.length,
      notes,
    }),
  );
});

export const getSingleNote = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const note = await findUserNote(id, req.user._id);

  res.status(200).json(new ApiResponse(200, "Note fetched successfully", note));
});

export const updateNote = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { title, content, tags, isPinned, isArchived } = req.body;

  // Find note
  const note = await findUserNote(id, req.user._id);

  // Update only provided fields
  if (title !== undefined) note.title = title;
  if (content !== undefined) note.content = content;
  if (tags !== undefined) note.tags = tags;
  if (isPinned !== undefined) note.isPinned = isPinned;
  if (isArchived !== undefined) note.isArchived = isArchived;

  await note.save();

  res.status(200).json(new ApiResponse(200, "Note updated successfully", note));
});

export const deleteNote = asyncHandler(async (req, res) => {
  const { id } = req.params;

  // Find note
  const note = await findUserNote(id, req.user._id);

  // Delete note
  await note.deleteOne();

  res.status(200).json(new ApiResponse(200, "Note deleted successfully"));
});

export const togglePinNote = asyncHandler(async (req, res) => {
  const { id } = req.params;

  // Find note
  const note = await findUserNote(id, req.user._id);

  // Toggle pin status
  note.isPinned = !note.isPinned;

  await note.save();

  res
    .status(200)
    .json(
      new ApiResponse(
        200,
        note.isPinned
          ? "Note pinned successfully"
          : "Note unpinned successfully",
        note,
      ),
    );
});

export const toggleArchiveNote = asyncHandler(async (req, res) => {
  const { id } = req.params;

  // Find note
  const note = await findUserNote(id, req.user._id);

  // Toggle archive status
  note.isArchived = !note.isArchived;

  await note.save();

  res
    .status(200)
    .json(
      new ApiResponse(
        200,
        note.isArchived
          ? "Note archived successfully"
          : "Note restored successfully",
        note,
      ),
    );
});

export const getArchivedNotes = asyncHandler(async (req, res) => {
  const notes = await Note.find({
    owner: req.user._id,
    isArchived: true,
  }).sort({
    updatedAt: -1,
  });

  res.status(200).json(
    new ApiResponse(200, "Archived notes fetched successfully", {
      count: notes.length,
      notes,
    }),
  );
});

export const searchNotes = asyncHandler(async (req, res) => {
  const { q } = req.query;

  if (!q) {
    throw new ApiError(400, "Search query is required");
  }

  const notes = await Note.find({
    owner: req.user._id,
    isArchived: false,
    $or: [
      {
        title: {
          $regex: q,
          $options: "i",
        },
      },
      {
        content: {
          $regex: q,
          $options: "i",
        },
      },
    ],
  }).sort({
    isPinned: -1,
    updatedAt: -1,
  });

  res.status(200).json(
    new ApiResponse(200, "Notes searched successfully", {
      count: notes.length,
      notes,
    }),
  );
});
