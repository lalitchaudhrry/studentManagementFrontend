import axios from "axios";

const API_URL = "https://studentmanagementbackend-k8un.onrender.com";

export const getAllStudents = () => axios.get(API_URL);

export const addStudent = (student) =>
  axios.post(API_URL, student);

export const deleteStudent = (id) =>
  axios.delete(`${API_URL}/${id}`);

export const getStudentByAdmissionNo = (admissionNo) =>
    axios.get(`${API_URL}/${admissionNo}`);
  
