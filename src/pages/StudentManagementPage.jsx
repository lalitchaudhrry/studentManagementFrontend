import StudentList from "../components/StudentList";

export default function StudentManagementPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl font-semibold text-primary mb-6">
        Manage Students
      </h2>
      <StudentList />
    </div>
  );
}
