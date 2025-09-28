import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../store/store";
import { addStudent, updateStudent } from "../store/slices/studentSlice";
import { Student } from "../types/student";

interface Props {
  open: boolean;
  onClose: () => void;
  editingStudent: Student | null;
}

const StudentForm: React.FC<Props> = ({ open, onClose, editingStudent }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [name, setName] = useState("");
  const [age, setAge] = useState<number | "">("");
  const [grade, setGrade] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingStudent) {
      setName(editingStudent.name);
      setAge(editingStudent.age);
      setGrade(editingStudent.grade);
    } else {
      setName("");
      setAge("");
      setGrade("");
    }
  }, [editingStudent]);

  const handleSubmit = () => {
    if (!name.trim()) {
      setError("Tên sinh viên không được để trống");
      return;
    }
    if (age === "" || age < 0) {
      setError("Tuổi sinh viên không hợp lệ");
      return;
    }
    if (!grade.trim()) {
      setError("Tên lớp học không được để trống");
      return;
    }
    setError("");

    if (editingStudent) {
      dispatch(updateStudent({ ...editingStudent, name, age: Number(age), grade }));
    } else {
      dispatch(addStudent({ name, age: Number(age), grade }));
    }

    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{editingStudent ? "Edit Student" : "Add Student"}</DialogTitle>
      <DialogContent>
        <TextField
          label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Age"
          type="number"
          value={age}
          onChange={(e) => setAge(Number(e.target.value))}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Grade"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
          fullWidth
          margin="normal"
        />
        {error && <p style={{ color: "red" }}>{error}</p>}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit}>
          {editingStudent ? "Save" : "Add"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default StudentForm;
