import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { toast } from "react-hot-toast";
import { ArrowLeftIcon, LoaderIcon, Trash2Icon } from "lucide-react";

import api from "../utils/axios.js";

const Detail = () => {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    let active = true;

    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`);
        if (active) setNote(res.data);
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

  const handleDelete = async () => {
    if (deleting) return;
    if (!window.confirm("Are you sure you want to delete this note?")) return;

    setDeleting(true);
    try {
      await api.delete(`/notes/${id}`);
      toast.success("Note deleted");
      navigate("/");
    } catch (error) {
      console.error("Error deleting note:", error);
      toast.error(error.response?.data?.message || "Failed to delete note");
      setDeleting(false);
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
      await api.put(`/notes/${id}`, {
        title: trimmedTitle,
        content: trimmedContent,
      });
      toast.success("Note updated successfully");
      navigate("/");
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
              onClick={handleDelete}
              disabled={deleting}
              className="btn btn-error btn-outline"
            >
              <Trash2Icon className="size-5" />
              {deleting ? "Deleting..." : "Delete Note"}
            </button>
          </div>

          <div className="card bg-base-100">
            <div className="card-body">
              <form onSubmit={handleSave} className="space-y-4">
                <div className="form-control">
                  <label htmlFor="detail-title" className="label">
                    <span className="label-text">Title</span>
                  </label>
                  <input
                    id="detail-title"
                    type="text"
                    placeholder="Note Title"
                    className="input input-bordered w-full"
                    maxLength={255}
                    value={note.title}
                    onChange={(e) => setNote({ ...note, title: e.target.value })}
                  />
                </div>

                <div className="form-control">
                  <label htmlFor="detail-content" className="label">
                    <span className="label-text">Content</span>
                  </label>
                  <textarea
                    id="detail-content"
                    placeholder="Write your note here..."
                    className="textarea textarea-bordered h-32 w-full"
                    maxLength={10000}
                    value={note.content}
                    onChange={(e) => setNote({ ...note, content: e.target.value })}
                  />
                </div>

                <div className="card-actions justify-end">
                  <button type="submit" className="btn btn-primary" disabled={saving}>
                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Detail;
