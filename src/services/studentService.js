import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_STUDENT_API_URL ||
  "https://5ncqmwxxgc.execute-api.ap-southeast-2.amazonaws.com";

const API_URL = `${API_BASE_URL}/api/students`;

export const DEPARTMENTS = ["CSE", "IT", "ECE", "Mechanical", "Civil"];
export const YEARS = [1, 2, 3, 4];

export const getAllStudents = () =>
  axios.get(API_URL);

// filters = { keyword, department, year }. Empty ones are left out.
export const searchStudents = (filters, signal) => {
  const params = Object.fromEntries(
    Object.entries(filters).filter(([, value]) => value)
  );
  return axios.get(`${API_URL}/search`, { params, signal });
};

export const addStudent = (student) =>
  axios.post(API_URL, student);

export const updateStudent = (id, student) =>
  axios.put(`${API_URL}/id/${id}`, student);

export const deleteStudent = (id) =>
  axios.delete(`${API_URL}/id/${id}`);

// The backend answers a bad request with { fieldName: "what is wrong" }
export const readErrors = (error) => {
  const status = error.response?.status;
  if (status === 400 || status === 404 || status === 409) return error.response.data;
  return { message: "Not saved. Check your connection and try again." };
};
