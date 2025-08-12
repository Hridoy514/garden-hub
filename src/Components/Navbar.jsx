import { Link, NavLink } from "react-router";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../authProviders/AuthProvider";
import { FaLeaf, FaMoon, FaSun, FaBars } from "react-icons/fa";
import { toast } from "react-toastify";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleLogout = () => {
    logout()
      .then(() => toast.success("Logout successful!"))
      .catch(() => toast.error("Logout failed"));
  };

  const navLinks = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "text-success font-semibold underline underline-offset-4"
              : "hover:text-success transition"
          }
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/featured-gardeners"
          className={({ isActive }) =>
            isActive
              ? "text-success font-semibold underline underline-offset-4"
              : "hover:text-success transition"
          }
        >
          Featured Gardeners
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/explore-gardeners"
          className={({ isActive }) =>
            isActive
              ? "text-success font-semibold underline underline-offset-4"
              : "hover:text-success transition"
          }
        >
          Explore Gardeners
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/add-tips"
          className={({ isActive }) =>
            isActive
              ? "text-success font-semibold underline underline-offset-4"
              : "hover:text-success transition"
          }
        >
          Share a Tip
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/browse-tips"
          className={({ isActive }) =>
            isActive
              ? "text-success font-semibold underline underline-offset-4"
              : "hover:text-success transition"
          }
        >
          Browse Tips
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/my-tips"
          className={({ isActive }) =>
            isActive
              ? "text-success font-semibold underline underline-offset-4"
              : "hover:text-success transition"
          }
        >
          My Tips
        </NavLink>
      </li>
    </>
  );
  

  return (
    <div className="navbar bg-base-100 shadow sticky top-0 z-50 px-4 md:px-8">
      <div className="flex-1">
        <Link
          to="/"
          className="text-xl md:text-2xl font-bold flex items-center gap-2 text-green-700 dark:text-green-700"
        >
          <FaLeaf className="text-success text-xl" />
          GardenHub
        </Link>
      </div>

      <div className="flex gap-2">
        {/* Desktop Nav */}
        <ul className="hidden lg:flex gap-8 items-center menu-horizontal px-1 text-sm font-medium">
          {navLinks}
        </ul>

        {/* Theme Toggle */}
        <button
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="btn btn-ghost text-xl"
        >
          {theme === "light" ? <FaMoon /> : <FaSun />}
        </button>

        {/* Auth Section */}
        {!user ? (
          <Link to="/login" className="btn btn-success btn-sm">
            Login
          </Link>
        ) : (
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full">
                <img src={user.photoURL || "/avatar.png"} alt="User Avatar" />
              </div>
            </div>
            <ul
              tabIndex={0}
              className="menu dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
            >
              <li>
                <span className="text-sm">{user.displayName}</span>
              </li>
              <li>
                <button onClick={handleLogout} className="text-red-500">
                  Logout
                </button>
              </li>
            </ul>
          </div>
        )}

        {/* Mobile Menu Button */}
        <div className="dropdown dropdown-end lg:hidden">
          <label tabIndex={0} className="btn btn-ghost text-xl">
            <FaBars />
          </label>
          <ul
            tabIndex={0}
            className="menu dropdown-content mt-3 z-[1] p-3 shadow bg-base-100 rounded-box w-60 text-sm font-medium space-y-1"
          >
            {navLinks}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
