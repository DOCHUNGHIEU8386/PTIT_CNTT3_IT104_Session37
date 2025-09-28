import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { studentApi } from "../../api/studentApi";
import { Student } from "../../types/student";

export const getAllStudents = createAsyncThunk("students/getAll", async () => {
  const res = await studentApi.getAll();
  return res.data;
});

export const addStudent = createAsyncThunk("students/add", async (student: Omit<Student, "id">) => {
  const res = await studentApi.add(student);
  return res.data;
});

export const updateStudent = createAsyncThunk("students/update", async (student: Student) => {
  const res = await studentApi.update(student);
  return res.data;
});

export const deleteStudent = createAsyncThunk("students/delete", async (id: number) => {
  await studentApi.delete(id);
  return id;
});

interface StudentState {
  students: Student[];
  loading: boolean;
  error: string | null;
}

const initialState: StudentState = {
  students: [],
  loading: false,
  error: null,
};

const studentSlice = createSlice({
  name: "students",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllStudents.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllStudents.fulfilled, (state, action) => {
        state.loading = false;
        state.students = action.payload;
      })
      .addCase(getAllStudents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Error";
      })
      .addCase(addStudent.fulfilled, (state, action) => {
        state.students.push(action.payload);
      })
      .addCase(updateStudent.fulfilled, (state, action) => {
        state.students = state.students.map((s) =>
          s.id === action.payload.id ? action.payload : s
        );
      })
      .addCase(deleteStudent.fulfilled, (state, action) => {
        state.students = state.students.filter((s) => s.id !== action.payload);
      });
  },
});

export default studentSlice.reducer;
