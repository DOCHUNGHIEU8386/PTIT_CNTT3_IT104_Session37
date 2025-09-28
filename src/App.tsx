import React, { useEffect, useState } from "react";
import { Container, Button, CircularProgress } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "./store/store";
import {
  getAllStudents,
  deleteStudent,
} from "./store/slices/studentSlice";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import ConfirmDialog from "./components/ConfirmDialog";
import { Student } from "./types/student";

function App() {
  const dispatch = useDispatch<AppDispatch>();
  const { students, loading } = useSelector((state: RootState) => state.students);
  const [openForm, setOpenForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  useEffect(() => {
    dispatch(getAllStudents());
  }, [dispatch]);

  const handleAdd = () => {
    setEditingStudent(null);
    setOpenForm(true);
  };

  const handleEdit = (student: Student) => {
    setEditingStudent(student);
    setOpenForm(true);
  };

  const handleDelete = (id: number) => {
    setDeleteId(id);
    setConfirmOpen(true);
  };

  const confirmDelete = () => {
    if (deleteId !== null) {
      dispatch(deleteStudent(deleteId));
    }
    setConfirmOpen(false);
  };

  return (
    <Container>
      <h1>Student Manager</h1>
      <Button variant="contained" onClick={handleAdd}>
        ADD STUDENT
      </Button>

      {loading ? (
        <CircularProgress />
      ) : (
        <StudentList students={students} onEdit={handleEdit} onDelete={handleDelete} />
      )}

      <StudentForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        editingStudent={editingStudent}
      />

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={confirmDelete}
      />
    </Container>
  );
}

export default App;
