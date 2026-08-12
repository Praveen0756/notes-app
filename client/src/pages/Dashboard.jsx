import { useEffect, useState } from "react";

import Layout from "../components/layout/Layout";
import NoteGrid from "../components/notes/NoteGrid";
import Button from "../components/common/Button";
import CreateNoteModal from "../components/notes/CreateNoteModal";
import ConfirmModal from "../components/common/ConfirmModal";

import {
  getAllNotes,
  deleteNote,
  togglePinNote,
  toggleArchiveNote,
  searchNotes,
} from "../services/noteService";
import toast from "react-hot-toast";

const Dashboard = () => {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [noteToDelete, setNoteToDelete] = useState(null);

  const fetchNotes = async () => {
    try {
      const response = await getAllNotes();

      setNotes(response.data.notes);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = (note) => {
    setNoteToDelete(note);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      await deleteNote(noteToDelete._id);

      await fetchNotes();

      toast.success("Note deleted successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete note");
    } finally {
      setShowDeleteModal(false);
      setNoteToDelete(null);
    }
  };

  const handlePin = async (note) => {
    try {
      await togglePinNote(note._id);

      await fetchNotes();

      toast.success(
        note.isPinned
          ? "Note unpinned successfully"
          : "Note pinned successfully",
      );
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update note");
    }
  };

  const handleArchive = async (note) => {
    try {
      await toggleArchiveNote(note._id);

      await fetchNotes();

      toast.success(
        note.isArchived
          ? "Note restored successfully"
          : "Note archived successfully",
      );
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update note");
    }
  };

  const handleSearch = async (value) => {
    setSearch(value);

    if (!value.trim()) {
      fetchNotes();
      return;
    }

    try {
      const response = await searchNotes(value);

      setNotes(response.data.notes);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">My Notes</h1>

          <p className="text-gray-500 mt-1">Manage your notes efficiently.</p>
        </div>

        <Button
          onClick={() => {
            setSelectedNote(null);
            setIsCreateModalOpen(true);
          }}
        >
          + New Note
        </Button>
      </div>

      <div className="mb-6">
        <input
          type="text"
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search notes..."
          className="
      w-full
      px-4
      py-2.5
      border
      rounded-lg
      outline-none
      focus:ring-2
      focus:ring-blue-500
    "
        />
      </div>

      <NoteGrid
        notes={notes}
        onEdit={(note) => {
          setSelectedNote(note);
          setIsCreateModalOpen(true);
        }}
        onDelete={handleDelete}
        onPin={handlePin}
        onArchive={handleArchive}
      />

      {isCreateModalOpen && (
        <CreateNoteModal
          note={selectedNote}
          onClose={() => {
            setIsCreateModalOpen(false);
            setSelectedNote(null);
          }}
          onNoteCreated={fetchNotes}
        />
      )}

      {showDeleteModal && (
        <ConfirmModal
          title="Delete Note"
          message="Are you sure you want to delete this note? This action cannot be undone."
          onConfirm={confirmDelete}
          onCancel={() => {
            setShowDeleteModal(false);
            setNoteToDelete(null);
          }}
        />
      )}
    </Layout>
  );
};

export default Dashboard;
