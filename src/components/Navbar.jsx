import { Link, NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `flex min-h-11 items-center border-b-3 font-medium ${
    isActive ? "border-ink" : "border-transparent hover:border-ink"
  }`;

export default function Navbar() {
  return (
    <header className="bg-marigold px-5 sm:px-8">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 py-3">
        <Link to="/" className="font-display text-2xl leading-none">
          Student Portal
        </Link>
        <div className="flex gap-6">
          <NavLink to="/students" className={linkClass}>Students</NavLink>
          <NavLink to="/add" className={linkClass}>Add student</NavLink>
        </div>
      </nav>
    </header>
  );
}
