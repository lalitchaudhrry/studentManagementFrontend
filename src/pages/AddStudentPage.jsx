import { useState } from "react";
import { Link } from "react-router-dom";
import Halftone from "../components/Halftone";
import StudentForm from "../components/StudentForm";
import { addStudent } from "../services/studentService";

export default function AddStudentPage() {
  const [added, setAdded] = useState([]);

  const handleSave = async (student) => {
    const res = await addStudent(student);
    setAdded([...added, res.data.name]);
  };

  return (
    <div className="grid flex-1 bg-marigold md:grid-cols-[1.35fr_1fr]">
      <section className="bg-paper px-5 py-10 sm:px-8 md:py-16">
        <div className="ml-auto max-w-2xl md:pr-8">
          <h1 className="mb-8 text-5xl md:text-6xl">Add a student</h1>
          <p role="status">
            {added.length > 0 && (
              <span className="mb-8 block bg-marigold px-4 py-3 font-medium">
                {added.at(-1)} is added.{" "}
                <Link to="/students" className="underline underline-offset-4">See all students</Link>
              </span>
            )}
          </p>
          <StudentForm buttonText="Add student" onSave={handleSave} />
        </div>
      </section>
      {/* The cap is tossed each time a student is added */}
      <div className="hidden items-end px-8 md:flex">
        <Halftone toss={added.length} className="max-w-md" />
      </div>
    </div>
  );
}
