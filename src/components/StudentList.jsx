import React from "react";

function StudentList({ students, onEdit, onDelete }) {
  return (
    <div className="container">
      <h2>Danh Sách Sinh Viên</h2>
      {students.length === 0 ? (
        <p>Không có sinh viên nào.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Mã SV</th>
              <th>Họ tên</th>
              <th>Niên khóa</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {students.map((sv) => (
              <tr key={sv.id}>
                <td>{sv.id}</td>
                <td>{sv.name}</td>
                <td>{sv.year}</td>
                <td className="actions">
                  <button className="edit-btn" onClick={() => onEdit(sv)}>
                    Sửa
                  </button>
                  <button className="delete-btn" onClick={() => onDelete(sv.id)}>
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentList;
