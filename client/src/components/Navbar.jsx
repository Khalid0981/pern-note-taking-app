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

  const initial = user?.name?.trim()?.charAt(0)?.toUpperCase() || "?";

  return (
    <header className="bg-base-300 border-b border-base-content/10 sticky top-0 z-20">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:py-4">
        <div className="flex items-center justify-between gap-3">
          <Link
            to="/"
            className="text-xl sm:text-3xl font-bold text-primary font-mono tracking-tight truncate"
          >
            Note Taking App
          </Link>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {user && (
              <div
                className="hidden sm:flex items-center gap-2 px-2 py-1 rounded-full bg-base-200/80"
                title={user.email}
              >
                <span className="size-7 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center">
                  {initial}
                </span>
                <span className="text-sm text-base-content/80 truncate max-w-36 pr-1">
                  {user.name}
                </span>
              </div>
            )}

            <Link to="/create" className="btn btn-primary btn-sm sm:btn-md">
              <PlusIcon className="size-4 sm:size-5" />
              <span>New Note</span>
            </Link>

            {user && (
              <button
                type="button"
                onClick={handleLogout}
                className="btn btn-ghost btn-sm sm:btn-md"
                aria-label="Sign out"
                title="Sign out"
              >
                <LogOutIcon className="size-4 sm:size-5" />
                <span className="hidden md:inline">Logout</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
