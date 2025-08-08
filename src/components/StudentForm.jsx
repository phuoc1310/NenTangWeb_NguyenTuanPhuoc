import React, { useState, useEffect } from "react";

function StudentForm({ onAdd, onUpdate, editingStudent, onCancel }) {
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    year: "",
  });

  useEffect(() => {
    if (editingStudent) {
      setFormData(editingStudent);
    } else {
      setFormData({ id: "", name: "", year: "" });
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.id.trim() || !formData.name.trim() || !formData.year.trim()) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    const yearValue = parseInt(formData.year);
    if (isNaN(yearValue) || formData.year.length !== 4 || yearValue < 1900 || yearValue > 2100) {
      alert("Vui lòng nhập niên khóa hợp lệ (ví dụ: 2000)");
      return;
    }

    if (editingStudent) {
      onUpdate(formData);
    } else {
      const added = onAdd(formData);
      if (!added) return;
    }

    setFormData({ id: "", name: "", year: "" });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <h2>{editingStudent ? "Cập Nhật Sinh Viên" : "Thêm Sinh Viên"}</h2>

      <div>
        <label>Mã SV: </label>
        <input
          type="text"
          name="id"
          value={formData.id}
          onChange={handleChange}
          disabled={!!editingStudent}
        />
      </div>

      <div>
        <label>Họ Tên: </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Niên Khóa: </label>
        <input
          type="text"
          name="year"
          value={formData.year}
          onChange={handleChange}
        />
      </div>

      <div style={{ marginTop: "10px" }}>
        <button type="submit">
          {editingStudent ? "Cập Nhật" : "Thêm"}
        </button>
        {editingStudent && (
          <button
            type="button"
            onClick={() => {
              onCancel();
              setFormData({ id: "", name: "", year: "" });
            }}
            style={{ marginLeft: "10px" }}
          >
            Hủy
          </button>
        )}
      </div>
    </form>
  );
}

export default StudentForm;
