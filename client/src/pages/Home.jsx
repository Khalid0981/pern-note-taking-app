import { useEffect, useState } from "react"
import toast from "react-hot-toast"

import Navbar from "../components/Navbar.jsx"
import NoteCard from "../components/NoteCard.jsx"
import NotesNotFound from "../components/NotesNotFound.jsx"

import api from "../utils/axios.js"

const Home = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await api.get("/notes")
        setNotes(res.data)
      } catch (error) {
        toast.error("Error fetching notes", error)
      } finally{
        setLoading(false)
      }
    }
    fetchNotes()
  }, [])

  return (
    <div className="min-h-screen">
      <Navbar/>
      <div className="max-w-7xl max-auto p-4 mt-6">
        {loading && <div className="text-center text-primary py-10">Loading Notes....</div>}
        {notes.length === 0 && <NotesNotFound/>}
        {notes.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 pag-6">
            {notes.map((note)=>(
              <NoteCard key={note._id} note={note} setNotes={setNotes}/>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Home