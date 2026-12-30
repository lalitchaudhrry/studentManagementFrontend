import { useState } from "react";
import { DEPARTMENTS, YEARS, readErrors } from "../services/studentService";

const EMPTY = { name: "", admissionNo: "", email: "", department: "", year: "" };

// Used for both adding and editing. `onSave` sends the student to the backend.
export default function StudentForm({ student = EMPTY, buttonText, onSave, onCancel }) {
  const [values, setValues] = useState(student);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined, message: undefined });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrors({});
    try {
      await onSave({ ...values, year: Number(values.year) });
      setValues(student);
    } catch (error) {
      setErrors(readErrors(error));
    } finally {
      setSaving(false);
    }
  };

  // Everything an input needs, so each field below stays short
  const field = (name) => ({
    id: name,
    name,
    value: values[name] ?? "",
    onChange: handleChange,
    required: true,
    className: "field",
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  // An older record may have a department that is not in our list
  const departments =
    student.department && !DEPARTMENTS.includes(student.department)
      ? [...DEPARTMENTS, student.department]
      : DEPARTMENTS;

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <Field name="name" label="Full name" error={errors.name} wide>
        <input {...field("name")} maxLength={80} autoComplete="off" />
      </Field>
      <Field name="admissionNo" label="Admission number" error={errors.admissionNo}>
        <input {...field("admissionNo")} maxLength={30} autoComplete="off" />
      </Field>
      <Field name="email" label="Email" error={errors.email}>
        <input {...field("email")} type="email" maxLength={120} autoComplete="off" />
      </Field>
      <Field name="department" label="Department" error={errors.department}>
        <select {...field("department")}>
          <option value="" disabled>Choose a department</option>
          {departments.map((d) => <option key={d}>{d}</option>)}
        </select>
      </Field>
      <Field name="year" label="Year" error={errors.year}>
        <select {...field("year")}>
          <option value="" disabled>Choose a year</option>
          {YEARS.map((y) => <option key={y} value={y}>Year {y}</option>)}
        </select>
      </Field>

      {errors.message && (
        <p role="alert" className="font-medium text-danger sm:col-span-2">{errors.message}</p>
      )}

      <div className="mt-2 flex flex-wrap gap-3 sm:col-span-2">
        <button className="btn btn-dark" disabled={saving}>
          {saving ? "Saving…" : buttonText}
        </button>
        {onCancel && (
          <button type="button" className="btn btn-light" onClick={onCancel}>Cancel</button>
        )}
      </div>
    </form>
  );
}

function Field({ name, label, error, wide, children }) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={name} className="mb-1 block font-semibold">{label}</label>
      {children}
      {error && (
        <p id={`${name}-error`} role="alert" className="mt-1 font-medium text-danger">{error}</p>
      )}
    </div>
  );
}
