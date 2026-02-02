import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg transition-all ${
      isActive
        ? "bg-highlight text-primary font-semibold"
        : "text-white hover:bg-white/10"
    }`;

  return (
    <nav className="bg-gradient-to-r from-primary to-secondary shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Brand */}
        <h1 className="text-xl font-bold tracking-wide text-white">
          Student Portal
        </h1>

        {/* Links */}
        <div className="flex gap-3 text-sm">
          <NavLink to="/add" className={linkClass}>
            New Student
          </NavLink>
          <NavLink to="/students" className={linkClass}>
            Manage Students
          </NavLink>
          <NavLink to="/search" className={linkClass}>
            Search Student
        </NavLink>

        </div>

      </div>
    </nav>
  );
}
