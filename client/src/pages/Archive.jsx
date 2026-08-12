import { useEffect, useState } from "react";

import Layout from "../components/layout/Layout";
import NoteGrid from "../components/notes/NoteGrid";

import {
  getArchivedNotes,
  toggleArchiveNote,
  deleteNote,
} from "../services/noteService";

import toast from "react-hot-toast";

const Archive = () => {
  const [notes, setNotes] = useState([]);

  const fetchArchivedNotes = async () => {
    try {
      const response = await getArchivedNotes();

      console.log("Archived response:", response);

      setNotes(response.data.notes);
    } catch (error) {
      console.error(error);
    }
  };

  const handleRestore = async (note) => {
    try {
      await toggleArchiveNote(note._id);

      await fetchArchivedNotes();

      toast.success("Note restored successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to restore note");
    }
  };

  const handleDelete = async (note) => {
    try {
      await deleteNote(note._id);

      await fetchArchivedNotes();

      toast.success("Note deleted permanently");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete note");
    }
  };

  useEffect(() => {
    fetchArchivedNotes();
  }, []);

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Archived Notes</h1>

        <p className="text-gray-500 mt-1">
          View and restore your archived notes.
        </p>
      </div>

      <NoteGrid
        notes={notes}
        onEdit={() => {}}
        onDelete={handleDelete}
        onPin={() => {}}
        onArchive={handleRestore}
        showRestore={true}
        emptyTitle="No archived notes"
        emptyMessage="Your archived notes will appear here."
      />
    </Layout>
  );
};

export default Archive;
