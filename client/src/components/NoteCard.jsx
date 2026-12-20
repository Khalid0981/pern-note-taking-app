import { useState } from "react";
import { Link } from "react-router";
import { PenSquareIcon, Trash2Icon } from "lucide-react";
import toast from "react-hot-toast";

import formatDate from "../utils/formatDate.js";
import api from "../utils/axios.js";

const NoteCard = ({ note, setNotes }) => {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async (e, id) => {
    e.preventDefault();
    if (deleting) return;

    if (!window.confirm("Are you sure you want to delete this note?")) return;

    setDeleting(true);
    try {
      await api.delete(`/notes/${id}`);
      setNotes((prev) => prev.filter((item) => item._id !== id));
      toast.success("Note deleted successfully");
    } catch (error) {
      console.error("Error in handleDelete:", error);
      toast.error("Failed to delete the note");
      setDeleting(false);
    }
  };

  return (
    <div className="card bg-base-100 hover:shadow-lg transition-all duration-200 border-t-4 border-solid border-green-400">
      <div className="card-body">
        <Link to={`/note/${note._id}`} className="block space-y-2">
          <h3 className="card-title text-base-content break-words">{note.title}</h3>
          <p className="text-base-content/70 line-clamp-3 break-words">{note.content}</p>
        </Link>
        <div className="card-actions justify-between items-center mt-4">
          <span className="text-sm text-base-content/60">
            {formatDate(note.updatedAt)}
          </span>
          <div className="flex items-center gap-1">
            <Link
              to={`/note/${note._id}`}
              className="btn btn-ghost btn-xs"
              aria-label={`Edit ${note.title}`}
            >
              <PenSquareIcon className="size-4" />
            </Link>
            <button
              className="btn btn-ghost btn-xs text-error"
              disabled={deleting}
              aria-label={`Delete ${note.title}`}
              onClick={(e) => handleDelete(e, note._id)}
            >
              <Trash2Icon className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
