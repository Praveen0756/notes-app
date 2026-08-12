import { Pencil, Trash2, Pin, Archive, RotateCcw } from "lucide-react";

const NoteCard = ({
  note,
  onEdit,
  onDelete,
  onPin,
  onArchive,
  showRestore = false,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-5 hover:shadow-md transition">
      {/* Header */}
      <div className="flex justify-between items-start">
        <h2 className="text-lg font-semibold text-gray-800">{note.title}</h2>

        {note.isPinned && <span className="text-yellow-500 text-xl">📌</span>}
      </div>

      {/* Content */}
      <p className="mt-3 text-gray-600 line-clamp-3">{note.content}</p>

      {/* Tags */}
      <div className="mt-4 flex flex-wrap gap-2">
        {note.tags?.map((tag) => (
          <span
            key={tag}
            className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-5 pt-4 border-t flex justify-between items-center">
        <button
          onClick={() => onEdit(note)}
          className="text-blue-600 hover:text-blue-700 text-sm font-medium"
        >
          <Pencil size={16} />
          Edit
        </button>

        <div className="flex gap-4">
          <button
            onClick={() => onPin(note)}
            title={note.isPinned ? "Unpin Note" : "Pin Note"}
            className={`transition ${
              note.isPinned
                ? "text-yellow-500"
                : "text-gray-500 hover:text-yellow-500"
            }`}
          >
            <Pin size={18} />
          </button>

          <button
            onClick={() => onArchive(note)}
            title={showRestore ? "Restore Note" : "Archive Note"}
            className={`transition ${
              showRestore
                ? "text-green-600 hover:text-green-700"
                : "text-gray-500 hover:text-blue-600"
            }`}
          >
            {showRestore ? <RotateCcw size={18} /> : <Archive size={18} />}
          </button>

          <button
            onClick={() => onDelete(note)}
            className="text-gray-500 hover:text-red-600 transition"
            title="Delete Note"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
