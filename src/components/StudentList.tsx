import React from "react";
import { Grid, Typography } from "@mui/material";
import StudentItem from "./StudentItem";
import { Student } from "../types/student";

interface Props {
  students: Student[];
  onEdit: (s: Student) => void;
  onDelete: (id: number) => void;
}

const StudentList: React.FC<Props> = ({ students, onEdit, onDelete }) => {
  if (!students.length) {
    return <Typography variant="h6">Không có sinh viên nào</Typography>;
  }

  return (
    <Grid container spacing={2}>
      {students.map((s) => (
        <Grid item key={s.id}>
          <StudentItem student={s} onEdit={onEdit} onDelete={onDelete} />
        </Grid>
      ))}
    </Grid>
  );
};

export default StudentList;
