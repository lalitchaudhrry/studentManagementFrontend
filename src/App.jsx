import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import AddStudentPage from "./pages/AddStudentPage";
import StudentManagementPage from "./pages/StudentManagementPage";
import SearchStudentPage from "./pages/SearchStudentPage";
export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background text-text">
        
        <Navbar />

        <main className="px-6 py-10">
          <Routes>
            <Route path="/" element={<Navigate to="/add" />} />
            <Route path="/add" element={<AddStudentPage />} />
            <Route path="/students" element={<StudentManagementPage />} />
            <Route path="/search" element={<SearchStudentPage />} />
          </Routes>
        </main>

        <footer className="border-t border-highlight/40 py-4 text-center text-sm text-gray-500">
          © 2026 · Student Management System
        </footer>

      </div>
    </BrowserRouter>
  );
}
