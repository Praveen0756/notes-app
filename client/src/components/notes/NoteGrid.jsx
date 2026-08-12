import NoteCard from "./NoteCard";

const NoteGrid = ({
  notes,
  onEdit,
  onDelete,
  onPin,
  onArchive,
  showRestore = false,
  emptyTitle = "No notes yet",
  emptyMessage = "Create your first note to get started.",
}) => {
  if (notes.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border p-10 text-center">
        <h2 className="text-2xl font-semibold">{emptyTitle}</h2>

        <p className="mt-2 text-gray-500">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {notes.map((note) => (
        <NoteCard
          key={note._id}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
          onPin={onPin}
          onArchive={onArchive}
          showRestore={showRestore}
        />
      ))}
    </div>
  );
};

export default NoteGrid;
