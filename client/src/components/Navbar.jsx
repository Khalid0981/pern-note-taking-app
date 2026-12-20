import { Link, useNavigate } from "react-router";
import { LogOutIcon, PlusIcon } from "lucide-react";
import toast from "react-hot-toast";

import { useAuth } from "../context/authContext.js";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Signed out");
    navigate("/login");
  };

  return (
    <header className="bg-base-300 border-b border-base-content/10">
      <div className="mx-auto max-w-7xl p-4">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="text-2xl sm:text-3xl font-bold text-primary font-mono tracking-tight">
            Note Taking App
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            {user && (
              <span className="hidden sm:inline text-sm text-base-content/70 truncate max-w-40">
                {user.name}
              </span>
            )}
            <Link to="/create" className="btn btn-primary btn-sm sm:btn-md">
              <PlusIcon className="size-4 sm:size-5" />
              <span>New Note</span>
            </Link>
            {user && (
              <button
                onClick={handleLogout}
                className="btn btn-ghost btn-sm sm:btn-md"
                aria-label="Sign out"
              >
                <LogOutIcon className="size-4 sm:size-5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
