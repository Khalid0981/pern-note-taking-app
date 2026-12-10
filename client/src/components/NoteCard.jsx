import { Link } from "react-router"
import { PenSquareIcon, Trash2Icon } from "lucide-react"
import toast from "react-hot-toast"

import formatDate from "../utils/formatDate.js"
import api from "../utils/axios.js"

const NoteCard = ({note, setNotes}) => {
    const handleDelete = async (e, id) => {
        e.preventDefault();

        if(!window.confirm("Are You sure you want to delete this note?")) return;

        try {
            await api.delete(`/notes/${id}`)
            setNotes((prev) => prev.filter(note => note._id !== id))
            toast.success("Note Deleted Successfully")
        } catch (error) {
            console.log("Error in handleDelete", error)
            toast.error("Failed to delete the note")
        }
    } 
  return (
        <div className="card bg-base-100 hover:shadow-lg transition-all duration-200 border-t-4 border-solid border-green-400">
            <div className="card-body">
                <h3 className="card-title text-base-centent">{note.title}</h3>
                <p className="text-base-centent/70 line-clamp-3">{note.content}</p>
                <div className="card-actions justify-between items-center mt-4">
                    <span className="text-sm text-base-content/60">
                        {formatDate(new Date(note.updatedAt))}
                    </span>
                    <div className="flex items-center gap-1">
                        <Link to={`/note/${note._id}`} className="hover-3d">
                            <PenSquareIcon className="size-4"/> 
                        </Link>
                        <button className="btn btn-ghost btn-xs text-error" onClick={(e) => handleDelete(e, note._id)}>
                            <Trash2Icon className="size-4"/>
                        </button>
                    </div>
                </div>
            </div>
        </div>
  )
}

export default NoteCard