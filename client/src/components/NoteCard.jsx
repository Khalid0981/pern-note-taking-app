import { useState } from "react";
import { Link } from "react-router";
import { PenSquareIcon, Trash2Icon } from "lucide-react";
import toast from "react-hot-toast";

import ConfirmModal from "./ConfirmModal.jsx";
import { formatFullDate, formatRelativeDate } from "../utils/formatDate.js";
import api from "../utils/axios.js";

const NoteCard = ({ note, setNotes }) => {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDeleteConfirm = async () => {
    if (deleting) return;

    setDeleting(true);
    try {
      await api.delete(`/notes/${note._id}`);
      setNotes((prev) => prev.filter((item) => item._id !== note._id));
      toast.success("Note deleted successfully");
      setConfirmOpen(false);
    } catch (error) {
      console.error("Error in handleDelete:", error);
      toast.error(error.response?.data?.message || "Failed to delete the note");
      setDeleting(false);
    }
  };

  return (
    <>
      <article className="card bg-base-100 border border-base-content/5 border-t-4 border-t-primary hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
        <div className="card-body">
          <Link
            to={`/note/${note._id}`}
            className="block space-y-2 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <h3 className="card-title text-base-content break-words line-clamp-2">
              {note.title}
            </h3>
            <p className="text-base-content/70 line-clamp-3 break-words whitespace-pre-line">
              {note.content}
            </p>
          </Link>

          <div className="card-actions justify-between items-center mt-4 pt-2 border-t border-base-content/10">
            <span
              className="text-xs text-base-content/60"
              title={`Last updated: ${formatFullDate(note.updatedAt)}`}
            >
              Updated {formatRelativeDate(note.updatedAt)}
            </span>
            <div className="flex items-center gap-1">
              <Link
                to={`/note/${note._id}`}
                className="btn btn-ghost btn-xs"
                aria-label={`Edit ${note.title}`}
                title="Edit note"
              >
                <PenSquareIcon className="size-4" />
              </Link>
              <button
                type="button"
                className="btn btn-ghost btn-xs text-error"
                disabled={deleting}
                aria-label={`Delete ${note.title}`}
                title="Delete note"
                onClick={() => setConfirmOpen(true)}
              >
                <Trash2Icon className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </article>

      <ConfirmModal
        isOpen={confirmOpen}
        title="Delete note?"
        message={`Are you sure you want to delete "${note.title}"? This action cannot be undone.`}
        confirmText="Delete Note"
        loading={deleting}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
};

export default NoteCard;
