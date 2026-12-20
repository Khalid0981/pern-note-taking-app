import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import Navbar from "../components/Navbar.jsx";
import NoteCard from "../components/NoteCard.jsx";
import NotesNotFound from "../components/NotesNotFound.jsx";

import api from "../utils/axios.js";

const Home = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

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

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setRetryCount((count) => count + 1);
  };

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      <main className="max-w-7xl mx-auto p-4 mt-6">
        {loading && (
          <div className="text-center text-primary py-10">Loading notes...</div>
        )}

        {!loading && error && (
          <div className="flex flex-col items-center justify-center py-16 space-y-4 text-center">
            <p className="text-error text-lg">{error}</p>
            <button onClick={handleRetry} className="btn btn-primary btn-outline">
              Retry
            </button>
          </div>
        )}

        {!loading && !error && notes.length === 0 && <NotesNotFound />}

        {!loading && !error && notes.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <NoteCard key={note._id} note={note} setNotes={setNotes} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;
