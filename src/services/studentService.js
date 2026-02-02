import axios from "axios";

// Backend base URL from environment variable
const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  "https://studentmanagementbackend-k8un.onrender.com";

// Final API endpoint
const API_URL = `${API_BASE_URL}/api/students`;

export const getAllStudents = () =>
  axios.get(API_URL);

export const addStudent = (student) =>
  axios.post(API_URL, student);

export const deleteStudent = (id) =>
  axios.delete(`${API_URL}/${id}`);

export const getStudentByAdmissionNo = (admissionNo) =>
  axios.get(`${API_URL}/${admissionNo}`);
