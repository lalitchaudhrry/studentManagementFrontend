import AddStudent from "../components/AddStudent";

export default function AddStudentPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-semibold text-primary mb-6">
        New Student
      </h2>
      <AddStudent />
    </div>
  );
}
