import { useState } from "react";
import { addStudent } from "../services/studentService";

export default function AddStudent() {
  const [student, setStudent] = useState({
    name: "",
    admissionNo: "",
    email: "",
    department: "",
    year: ""
  });

  const handleChange = (e) =>
    setStudent({ ...student, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addStudent(student);
    setStudent({ name:"", admissionNo:"", email:"", department:"", year:"" });
    window.location.reload();
  };

  return (
    <div className="bg-surface rounded-2xl shadow-xl p-6 border border-accent/40">
      <h2 className="text-xl font-semibold text-primary mb-4">
        Add New Student
      </h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        {["name","admissionNo","email","department","year"].map(field => (
          <input
            key={field}
            name={field}
            value={student[field]}
            onChange={handleChange}
            placeholder={field}
            className="
              w-full p-3 rounded-lg border
              focus:outline-none
              focus:ring-2 focus:ring-secondary
            "
            required
          />
        ))}

        <button
          className="
            w-full mt-3 py-3 rounded-lg
            bg-primary text-white font-semibold
            hover:bg-secondary transition-all
          "
        >
          Add Student
        </button>
      </form>
    </div>
  );
}
