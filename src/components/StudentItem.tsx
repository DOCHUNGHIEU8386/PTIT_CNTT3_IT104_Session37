import React from "react";
import { Card, CardContent, Typography, IconButton } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { Student } from "../types/student";

interface Props {
  student: Student;
  onEdit: (s: Student) => void;
  onDelete: (id: number) => void;
}

const StudentItem: React.FC<Props> = ({ student, onEdit, onDelete }) => {
  return (
    <Card sx={{ margin: 2, minWidth: 200 }}>
      <CardContent>
        <Typography variant="h6">{student.name}</Typography>
        <Typography>Age: {student.age}</Typography>
        <Typography>Grade: {student.grade}</Typography>
        <IconButton onClick={() => onEdit(student)}>
          <EditIcon />
        </IconButton>
        <IconButton onClick={() => onDelete(student.id)}>
          <DeleteIcon />
        </IconButton>
      </CardContent>
    </Card>
  );
};

export default StudentItem;
