// Component to display the list of students in a table
function StudentList({ students, editStudent, deleteStudentById }) {
  return (
    <div className="student-list">
      <h2 className="section-title">Student List</h2>
      <table className="student-table">
        <thead>
          <tr>
            {/* Table headers */}
            <th>Id</th>
            <th>Name</th>
            <th>Age</th>
            <th>Email</th>
            <th>Classes</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {/* Loop through all students and render a row for each */}
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.age}</td>
              <td>{student.email}</td>
              {/* Join classes array into a comma-separated string */}
              <td>{(student.classes || []).join(", ")}</td>
              <td>
                {/* Edit button fills the form with this student's data */}
                <button
                  className="btn btn-edit"
                  onClick={() => editStudent(student)}
                >
                  Edit
                </button>
                {/* Delete button removes this student */}
                <button
                  className="btn btn-delete"
                  onClick={() => deleteStudentById(student)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;
