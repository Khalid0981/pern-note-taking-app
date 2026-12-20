import { useEffect, useMemo, useState } from "react";
import { SearchIcon, XIcon } from "lucide-react";
import toast from "react-hot-toast";

import Navbar from "../components/Navbar.jsx";
import NoteCard from "../components/NoteCard.jsx";
import NotesNotFound from "../components/NotesNotFound.jsx";

import api from "../utils/axios.js";

const NotesSkeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {[1, 2, 3, 4, 5, 6].map((item) => (
      <div
        key={item}
        className="card bg-base-100 border border-base-content/5 border-t-4 border-t-base-300"
      >
        <div className="card-body space-y-3">
          <div className="skeleton h-6 w-2/3" />
          <div className="skeleton h-4 w-full" />
          <div className="skeleton h-4 w-5/6" />
          <div className="flex justify-between items-center pt-4">
            <div className="skeleton h-3 w-24" />
            <div className="flex gap-2">
              <div className="skeleton h-6 w-6 rounded" />
              <div className="skeleton h-6 w-6 rounded" />
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
);

const Home = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let active = true;

    const fetchNotes = async () => {
      try {
        const res = await api.get("/notes");
        if (active) setNotes(res.data);
      } catch (err) {
        console.error("Error fetching notes:", err);
        if (active) {
          setError("Unable to load notes. Please try again.");
          toast.error("Failed to fetch notes");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchNotes();
    return () => {
      active = false;
    };
  }, [retryCount]);

  const filteredNotes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return notes;

    return notes.filter(
      (note) =>
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query)
    );
  }, [notes, searchQuery]);

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setRetryCount((count) => count + 1);
  };

  const countLabel = searchQuery.trim()
    ? `Showing ${filteredNotes.length} of ${notes.length} ${notes.length === 1 ? "note" : "notes"}`
    : `${notes.length} ${notes.length === 1 ? "note" : "notes"}`;

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      <main className="max-w-7xl mx-auto p-4 sm:p-6">
        {!loading && !error && notes.length > 0 && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl font-semibold text-base-content">Your Notes</h2>
              <p className="text-sm text-base-content/60">{countLabel}</p>
            </div>

            <label className="input input-bordered flex items-center gap-2 w-full sm:w-80 bg-base-100">
              <SearchIcon className="size-4 text-base-content/50 shrink-0" />
              <input
                type="text"
                className="grow"
                placeholder="Search notes..."
                aria-label="Search notes"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="btn btn-ghost btn-xs btn-circle"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery("")}
                >
                  <XIcon className="size-3.5" />
                </button>
              )}
            </label>
          </div>
        )}

        {loading && <NotesSkeleton />}

        {!loading && error && (
          <div className="flex flex-col items-center justify-center py-16 space-y-4 text-center">
            <p className="text-error text-lg">{error}</p>
            <button onClick={handleRetry} className="btn btn-primary btn-outline">
              Retry
            </button>
          </div>
        )}

        {!loading && !error && notes.length === 0 && <NotesNotFound />}

        {!loading && !error && notes.length > 0 && filteredNotes.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 space-y-4 text-center">
            <SearchIcon className="size-10 text-base-content/40" />
            <h3 className="text-xl font-semibold">No matching notes</h3>
            <p className="text-base-content/65">
              No notes match &ldquo;{searchQuery.trim()}&rdquo;.
            </p>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => setSearchQuery("")}
            >
              Clear Search
            </button>
          </div>
        )}

        {!loading && !error && filteredNotes.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNotes.map((note) => (
              <NoteCard key={note._id} note={note} setNotes={setNotes} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;
