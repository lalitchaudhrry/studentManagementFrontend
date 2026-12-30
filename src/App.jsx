import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import StudentsPage from "./pages/StudentsPage";
import AddStudentPage from "./pages/AddStudentPage";
import NotFoundPage from "./pages/NotFoundPage";

const isDemo = import.meta.env.VITE_DEMO_MODE === "true";

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-dvh flex-col">
        <Navbar />

        <main className="flex flex-1 flex-col">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/students" element={<StudentsPage />} />
            <Route path="/add" element={<AddStudentPage />} />
            {/* Search is now part of the students page */}
            <Route path="/search" element={<Navigate to="/students" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <footer className="bg-ink px-5 py-6 text-paper sm:px-8">
          <p className="mx-auto max-w-6xl">
            Student Portal, built by Lalit Chaudhary with React and Spring Boot.
            {isDemo && " This is a demo with made-up students. It resets every night."}
          </p>
        </footer>
      </div>
    </BrowserRouter>
  );
}
