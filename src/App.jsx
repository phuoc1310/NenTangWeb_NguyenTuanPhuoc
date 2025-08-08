import React, { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  // Thêm sinh viên, kiểm tra trùng ID
  const handleAdd = (newStudent) => {
    if (students.find((sv) => sv.id === newStudent.id.trim())) {
      alert("Mã sinh viên đã tồn tại!");
      return false;
    }
    setStudents((prev) => [...prev, newStudent]);
    return true;
  };

  // Cập nhật sinh viên
  const handleUpdate = (updatedStudent) => {
    setStudents((prev) =>
      prev.map((sv) => (sv.id === updatedStudent.id ? updatedStudent : sv))
    );
    setEditingStudent(null);
  };

  // Xóa sinh viên
  const handleDelete = (id) => {
    if (window.confirm("Bạn có chắc muốn xóa sinh viên này?")) {
      setStudents((prev) => prev.filter((sv) => sv.id !== id));
      if (editingStudent && editingStudent.id === id) {
        setEditingStudent(null);
      }
    }
  };

  // Bắt đầu sửa
  const handleEdit = (student) => {
    setEditingStudent(student);
  };

  // Hủy sửa
  const handleCancelEdit = () => {
    setEditingStudent(null);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "auto" }}>
      <StudentForm
        onAdd={handleAdd}
        onUpdate={handleUpdate}
        editingStudent={editingStudent}
        onCancel={handleCancelEdit}
      />
      <StudentList
        students={students}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
