import { useCallback, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Dialog from "../components/Dialog";
import LoadMessage from "../components/LoadMessage";
import StudentForm from "../components/StudentForm";
import {
  DEPARTMENTS, YEARS, deleteStudent, searchStudents, updateStudent,
} from "../services/studentService";

export default function StudentsPage() {
  // Filters live in the address bar, so a filtered list can be shared or reloaded
  const [params, setParams] = useSearchParams();
  const keyword = params.get("keyword") ?? "";
  const department = params.get("department") ?? "";
  const year = params.get("year") ?? "";
  const isFiltered = Boolean(keyword || department || year);

  const [students, setStudents] = useState(null);
  const [failed, setFailed] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [deleteError, setDeleteError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async (signal) => {
    try {
      const res = await searchStudents({ keyword, department, year }, signal);
      setStudents(res.data);
      setFailed(false);
    } catch {
      if (!signal?.aborted) setFailed(true);
    }
  }, [keyword, department, year]);

  // Wait a moment after the last key press, and drop answers to older searches
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => load(controller.signal), 250);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [load]);

  const setFilter = (e) => {
    const next = new URLSearchParams(params);
    if (e.target.value) next.set(e.target.name, e.target.value);
    else next.delete(e.target.name);
    setParams(next, { replace: true });
  };

  const handleUpdate = async (student) => {
    await updateStudent(editing.id, student);
    setEditing(null);
    setNotice(`${student.name} is updated.`);
    await load();
  };

  const handleDelete = async () => {
    try {
      await deleteStudent(deleting.id);
    } catch (error) {
      // 404 means someone else already deleted this student
      if (error.response?.status !== 404) {
        setDeleteError("Not deleted. Check your connection and try again.");
        return;
      }
    }
    setNotice(`${deleting.name} is deleted.`);
    setDeleting(null);
    await load();
  };

  const departments =
    department && !DEPARTMENTS.includes(department) ? [...DEPARTMENTS, department] : DEPARTMENTS;

  return (
    <>
      <section className="bg-marigold px-5 pt-8 pb-8 sm:px-8 md:pt-12">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-5xl md:text-7xl">Students</h1>
          <div role="search" className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-[1fr_13rem_9rem]">
            <input
              type="search"
              name="keyword"
              aria-label="Name, admission number or email"
              placeholder="Name, admission number or email"
              value={keyword}
              onChange={setFilter}
              className="field col-span-2 md:col-span-1"
            />
            <select name="department" aria-label="Department" value={department} onChange={setFilter} className="field">
              <option value="">All departments</option>
              {departments.map((d) => <option key={d}>{d}</option>)}
            </select>
            <select name="year" aria-label="Year" value={year} onChange={setFilter} className="field">
              <option value="">All years</option>
              {YEARS.map((y) => <option key={y} value={y}>Year {y}</option>)}
            </select>
          </div>
        </div>
      </section>

      <section className="flex-1 bg-paper px-5 py-8 sm:px-8">
        <div className="mx-auto max-w-6xl">
          {students === null || failed ? (
            <LoadMessage failed={failed} onRetry={() => load()} />
          ) : (
            <>
              <div className="mb-4 flex min-h-11 flex-wrap items-center gap-x-5">
                <p role="status">
                  <strong className="font-semibold">
                    {students.length} {students.length === 1 ? "student" : "students"}
                  </strong>
                  {notice && <span className="ml-3 bg-marigold px-2 py-1">{notice}</span>}
                </p>
                {isFiltered && (
                  <button className="min-h-11 underline underline-offset-4" onClick={() => setParams({})}>
                    Clear filters
                  </button>
                )}
              </div>

              {students.length === 0 ? (
                <div className="border-t-2 py-10">
                  <p className="mb-4">
                    {isFiltered ? "No student matches. Try fewer filters or another spelling." : "There are no students yet."}
                  </p>
                  {!isFiltered && <Link to="/add" className="btn btn-dark">Add the first student</Link>}
                </div>
              ) : (
                <StudentTable
                  students={students}
                  onEdit={setEditing}
                  onDelete={(s) => { setDeleteError(""); setDeleting(s); }}
                />
              )}
            </>
          )}
        </div>
      </section>

      {editing && (
        <Dialog title="Edit student" onClose={() => setEditing(null)}>
          <StudentForm
            student={editing}
            buttonText="Save changes"
            onSave={handleUpdate}
            onCancel={() => setEditing(null)}
          />
        </Dialog>
      )}

      {deleting && (
        <Dialog title={`Delete ${deleting.name}?`} onClose={() => setDeleting(null)}>
          <p className="mb-6">This removes the record for {deleting.admissionNo}. You cannot undo it.</p>
          {deleteError && <p role="alert" className="mb-4 font-medium text-danger">{deleteError}</p>}
          <div className="flex flex-wrap gap-3">
            <button className="btn btn-danger" onClick={handleDelete}>Delete student</button>
            <button className="btn btn-light" onClick={() => setDeleting(null)}>Cancel</button>
          </div>
        </Dialog>
      )}
    </>
  );
}

// A table on laptops. On phones each row becomes a small block.
function StudentTable({ students, onEdit, onDelete }) {
  return (
    <table className="block w-full text-left md:table">
      <thead className="hidden border-b-2 md:table-header-group">
        <tr>
          {["Name", "Admission no.", "Email", "Department", "Year"].map((h) => (
            <th key={h} scope="col" className="py-3 pr-4 font-semibold">{h}</th>
          ))}
          <th scope="col"><span className="sr-only">Actions</span></th>
        </tr>
      </thead>
      <tbody className="block border-t-2 md:table-row-group md:border-t-0">
        {students.map((s) => (
          <tr key={s.id} className="grid grid-cols-[1fr_auto] gap-x-4 border-b border-graphite/40 py-3 hover:bg-cloud md:table-row">
            <td className="text-lg font-semibold md:py-2.5 md:pr-4">{s.name}</td>
            <td className="text-right md:py-2.5 md:pr-4 md:text-left">{s.admissionNo}</td>
            <td className="col-span-2 break-all text-graphite md:py-2.5 md:pr-4">{s.email}</td>
            <td className="self-center md:py-2.5 md:pr-4">
              {s.department}<span className="md:hidden">, year {s.year}</span>
            </td>
            <td className="hidden md:table-cell md:py-2.5 md:pr-4">{s.year}</td>
            <td className="flex justify-end gap-5 md:table-cell md:text-right md:whitespace-nowrap">
              <button
                aria-label={`Edit ${s.name}`}
                className="min-h-11 font-medium underline underline-offset-4 md:mr-5"
                onClick={() => onEdit(s)}
              >
                Edit
              </button>
              <button
                aria-label={`Delete ${s.name}`}
                className="min-h-11 font-medium text-danger underline underline-offset-4"
                onClick={() => onDelete(s)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
