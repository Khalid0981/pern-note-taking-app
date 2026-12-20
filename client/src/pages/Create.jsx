import { ArrowLeftIcon } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import toast from "react-hot-toast";

import api from "../utils/axios.js";

const MAX_TITLE = 255;
const MAX_CONTENT = 10000;

const Create = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle || !trimmedContent) {
      toast.error("All fields are required");
      return;
    }

    setLoading(true);
    try {
      await api.post("/notes", {
        title: trimmedTitle,
        content: trimmedContent,
      });
      toast.success("Note created successfully");
      navigate("/");
    } catch (error) {
      console.error("Error creating note:", error);
      toast.error(error.response?.data?.message || "Failed to create note");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Link to="/" className="btn btn-ghost mb-6">
            <ArrowLeftIcon className="size-5" />
            Back to Notes
          </Link>

          <div className="card bg-base-100 shadow-md border border-base-content/5">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-4">Create New Note</h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="form-control">
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="create-title" className="label p-0">
                      <span className="label-text font-medium">Title</span>
                    </label>
                    <span
                      className={`text-xs ${
                        title.length >= MAX_TITLE
                          ? "text-error"
                          : "text-base-content/50"
                      }`}
                    >
                      {title.length}/{MAX_TITLE}
                    </span>
                  </div>
                  <input
                    id="create-title"
                    type="text"
                    autoFocus
                    placeholder="Give your note a clear title"
                    className="input input-bordered w-full"
                    maxLength={MAX_TITLE}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div className="form-control">
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="create-content" className="label p-0">
                      <span className="label-text font-medium">Content</span>
                    </label>
                    <span
                      className={`text-xs ${
                        content.length >= MAX_CONTENT
                          ? "text-error"
                          : "text-base-content/50"
                      }`}
                    >
                      {content.length.toLocaleString()}/{MAX_CONTENT.toLocaleString()}
                    </span>
                  </div>
                  <textarea
                    id="create-content"
                    placeholder="Write your note here..."
                    className="textarea textarea-bordered min-h-60 w-full leading-relaxed"
                    maxLength={MAX_CONTENT}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                  />
                </div>

                <div className="card-actions justify-end gap-2 pt-2">
                  <Link to="/" className="btn btn-ghost">
                    Cancel
                  </Link>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? "Creating..." : "Create Note"}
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

export default Create;
