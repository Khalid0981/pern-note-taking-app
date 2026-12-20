import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { toast } from "react-hot-toast";
import { ArrowLeftIcon, LoaderIcon, Trash2Icon } from "lucide-react";

import ConfirmModal from "../components/ConfirmModal.jsx";
import api from "../utils/axios.js";
import { formatFullDate, formatRelativeDate } from "../utils/formatDate.js";

const MAX_TITLE = 255;
const MAX_CONTENT = 10000;

const Detail = () => {
  const [note, setNote] = useState(null);
  const [initialNote, setInitialNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    let active = true;

    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`);
        if (active) {
          setNote(res.data);
          setInitialNote({ title: res.data.title, content: res.data.content });
        }
      } catch (error) {
        console.error("Error fetching note:", error);
        if (active) {
          setNote(null);
          toast.error(error.response?.data?.message || "Failed to fetch note");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchNote();
    return () => {
      active = false;
    };
  }, [id]);

  const hasChanges =
    Boolean(note && initialNote) &&
    (note.title !== initialNote.title || note.content !== initialNote.content);

  useEffect(() => {
    if (!hasChanges) return;

    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [hasChanges]);

  const handleDeleteConfirm = async () => {
    if (deleting) return;

    setDeleting(true);
    try {
      await api.delete(`/notes/${id}`);
      toast.success("Note deleted");
      navigate("/");
    } catch (error) {
      console.error("Error deleting note:", error);
      toast.error(error.response?.data?.message || "Failed to delete note");
      setDeleting(false);
      setConfirmOpen(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const trimmedTitle = note.title.trim();
    const trimmedContent = note.content.trim();

    if (!trimmedTitle || !trimmedContent) {
      toast.error("Please add a title and content");
      return;
    }

    setSaving(true);
    try {
      const res = await api.put(`/notes/${id}`, {
        title: trimmedTitle,
        content: trimmedContent,
      });
      setNote(res.data);
      setInitialNote({ title: res.data.title, content: res.data.content });
      toast.success("Note updated successfully");
    } catch (error) {
      console.error("Error updating note:", error);
      toast.error(error.response?.data?.message || "Failed to update note");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <LoaderIcon className="animate-spin size-10 text-primary" />
      </div>
    );
  }

  if (!note) {
    return (
      <div className="min-h-screen bg-base-200">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto text-center py-16 space-y-4">
            <h2 className="text-2xl font-bold">Note not found</h2>
            <p className="text-base-content/70">
              This note may have been deleted or the link may be invalid.
            </p>
            <Link to="/" className="btn btn-primary">
              <ArrowLeftIcon className="size-5" />
              Back to Notes
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="btn btn-ghost">
              <ArrowLeftIcon className="size-5" />
              Back to Notes
            </Link>
            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              disabled={deleting}
              className="btn btn-error btn-outline btn-sm sm:btn-md"
            >
              <Trash2Icon className="size-4 sm:size-5" />
              Delete Note
            </button>
          </div>

          <div className="card bg-base-100 shadow-md border border-base-content/5">
            <div className="card-body">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h2 className="card-title text-2xl">Edit Note</h2>
                  <p
                    className="text-xs text-base-content/60 mt-1"
                    title={formatFullDate(note.updatedAt)}
                  >
                    Last updated {formatRelativeDate(note.updatedAt)}
                  </p>
                </div>
                {hasChanges && (
                  <span className="badge badge-warning badge-outline text-xs">
                    Unsaved changes
                  </span>
                )}
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div className="form-control">
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="detail-title" className="label p-0">
                      <span className="label-text font-medium">Title</span>
                    </label>
                    <span
                      className={`text-xs ${
                        note.title.length >= MAX_TITLE
                          ? "text-error"
                          : "text-base-content/50"
                      }`}
                    >
                      {note.title.length}/{MAX_TITLE}
                    </span>
                  </div>
                  <input
                    id="detail-title"
                    type="text"
                    placeholder="Note Title"
                    className="input input-bordered w-full"
                    maxLength={MAX_TITLE}
                    value={note.title}
                    onChange={(e) => setNote({ ...note, title: e.target.value })}
                  />
                </div>

                <div className="form-control">
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="detail-content" className="label p-0">
                      <span className="label-text font-medium">Content</span>
                    </label>
                    <span
                      className={`text-xs ${
                        note.content.length >= MAX_CONTENT
                          ? "text-error"
                          : "text-base-content/50"
                      }`}
                    >
                      {note.content.length.toLocaleString()}/{MAX_CONTENT.toLocaleString()}
                    </span>
                  </div>
                  <textarea
                    id="detail-content"
                    placeholder="Write your note here..."
                    className="textarea textarea-bordered min-h-60 w-full leading-relaxed"
                    maxLength={MAX_CONTENT}
                    value={note.content}
                    onChange={(e) => setNote({ ...note, content: e.target.value })}
                  />
                </div>

                <div className="card-actions justify-end gap-2 pt-2">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={saving || !hasChanges}
                  >
                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={confirmOpen}
        title="Delete note?"
        message={`Are you sure you want to delete "${note.title}"? This action cannot be undone.`}
        confirmText="Delete Note"
        loading={deleting}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
};

export default Detail;
