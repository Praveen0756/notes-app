import { createNote, updateNote } from "../../services/noteService";
import toast from "react-hot-toast";

import Input from "../common/Input";
import Button from "../common/Button";
import { useEffect, useState } from "react";

const CreateNoteModal = ({ note, onClose, onNoteCreated }) => {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    tags: "",
  });

  useEffect(() => {
    if (note) {
      setFormData({
        title: note.title,
        content: note.content,
        tags: note.tags.join(", "),
      });
    } else {
      setFormData({
        title: "",
        content: "",
        tags: "",
      });
    }
  }, [note]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        title: formData.title,
        content: formData.content,
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
      };

      if (note) {
        await updateNote(note._id, payload);
        toast.success("Note updated successfully");
      } else {
        await createNote(payload);
        toast.success("Note created successfully");
      }

      await onNoteCreated();

      setFormData({
        title: "",
        content: "",
        tags: "",
      });

      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create note");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="relative bg-white rounded-xl shadow-lg w-full max-w-lg p-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-4">
          {note ? "Edit Note" : "Create New Note"}
        </h2>

        <form onSubmit={handleSubmit}>
          <Input
            label="Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter note title"
          />

          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Content
            </label>

            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              rows="5"
              placeholder="Write your note..."
              className="
        w-full
        px-4
        py-2.5
        border
        border-gray-300
        rounded-lg
        outline-none
        focus:ring-2
        focus:ring-blue-500
      "
            />
          </div>

          <Input
            label="Tags"
            name="tags"
            value={formData.tags}
            onChange={handleChange}
            placeholder="work, personal, react"
          />

          <div className="flex justify-end gap-3 mt-6">
            <Button type="button" onClick={onClose}>
              Cancel
            </Button>

            <Button type="submit">{note ? "Update Note" : "Save Note"}</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateNoteModal;
