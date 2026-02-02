import { useState } from "react";
import { getStudentByAdmissionNo } from "../services/studentService";

export default function SearchStudentPage() {
  const [admissionNo, setAdmissionNo] = useState("");
  const [student, setStudent] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    try {
      const res = await getStudentByAdmissionNo(admissionNo);
      setStudent(res.data);
      setError("");
    } catch {
      setStudent(null);
      setError("Student not found");
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-surface p-6 rounded-2xl shadow-xl border border-accent/40">
      <h2 className="text-2xl font-semibold text-primary mb-4">
        Search Student
      </h2>

      <div className="flex gap-3 mb-4">
        <input
          value={admissionNo}
          onChange={(e) => setAdmissionNo(e.target.value)}
          placeholder="Enter Admission No"
          className="flex-1 p-3 rounded-lg border focus:ring-2 focus:ring-secondary"
        />
        <button
          onClick={handleSearch}
          className="px-6 rounded-lg bg-primary text-white hover:bg-secondary transition"
        >
          Search
        </button>
      </div>

      {error && <p className="text-danger">{error}</p>}

      {student && (
        <div className="mt-4 p-4 bg-light rounded-lg">
          <p><strong>Name:</strong> {student.name}</p>
          <p><strong>Admission No:</strong> {student.admissionNo}</p>
          <p><strong>Email:</strong> {student.email}</p>
          <p><strong>Department:</strong> {student.department}</p>
          <p><strong>Year:</strong> {student.year}</p>
        </div>
      )}
    </div>
  );
}
