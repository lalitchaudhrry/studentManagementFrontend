import { useEffect, useState } from "react";
import { getAllStudents, deleteStudent } from "../services/studentService";

export default function StudentList() {
  const [students, setStudents] = useState([]);

  const loadStudents = async () => {
    const res = await getAllStudents();
    setStudents(res.data);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  return (
    <div className="bg-surface rounded-2xl shadow-xl p-6 border border-accent/40">
      <h2 className="text-xl font-semibold text-primary mb-4">
        Student Records
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-secondary border-b">
            <tr>
              <th className="p-2 text-left">Name</th>
              <th className="p-2 text-left">Admission</th>
              <th className="p-2 text-left">Email</th>
              <th className="p-2 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s.id} className="border-b hover:bg-accent/10">
                <td className="p-2">{s.name}</td>
                <td className="p-2">{s.admissionNo}</td>
                <td className="p-2">{s.email}</td>
                <td className="p-2 text-center">
                <button
  onClick={() => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${s.name}?`
    );

    if (confirmed) {
      deleteStudent(s.id);
      loadStudents();
    }
  }}
  className="text-danger hover:underline"
>
  Delete
</button>

                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
