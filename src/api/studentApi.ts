import axios from "axios";
import { Student } from "../types/student";

const API_URL = "http://localhost:8080/students";

export const studentApi = {
  getAll: () => axios.get<Student[]>(API_URL),
  add: (student: Omit<Student, "id">) => axios.post<Student>(API_URL, student),
  update: (student: Student) => axios.put<Student>(`${API_URL}/${student.id}`, student),
  delete: (id: number) => axios.delete(`${API_URL}/${id}`)
};
