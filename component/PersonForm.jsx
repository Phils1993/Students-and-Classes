import { useState, useEffect } from "react";

// Form component to create, update, and add classes to a student
function PersonForm({
  studentToEdit,
  blankStudent,
  createStudent,
  updateStudent,
  addClassToStudent,
  classList,
}) {
  // Local state for the student being edited/created
  const [student, setStudent] = useState({ ...blankStudent });
  // Local state for selecting a new class to add
  const [newClass, setNewClass] = useState("");

  useEffect(() => {
    // When "Edit" is clicked, populate the form with that student's data
    setStudent(studentToEdit);
  }, [studentToEdit]);

  // Handle changes to text/number/email inputs
  function handleChange(e) {
    const { name, value } = e.target;
    setStudent({ ...student, [name]: value });
  }

  // Handle changes to the multi-select classes dropdown
  function handleClassesChange(e) {
    const selected = Array.from(e.target.selectedOptions, (opt) => opt.value);
    setStudent({ ...student, classes: selected });
  }

  return (
    <div className="person-form">
      <h2 className="section-title">Add / Edit Student</h2>
      {/* Debug: show current student object */}
      <pre className="debug-output">{JSON.stringify(student, null, 2)}</pre>

      <form className="form" onSubmit={(e) => e.preventDefault()}>
        {/* Student ID (read-only, assigned by server) */}
        <label>Id</label>
        <input type="text" readOnly value={student.id || ""} />

        {/* Student name */}
        <label>Name</label>
        <input name="name" value={student.name || ""} onChange={handleChange} />

        {/* Student age */}
        <label>Age</label>
        <input
          name="age"
          type="number"
          value={student.age || ""}
          onChange={handleChange}
        />

        {/* Student email */}
        <label>Email</label>
        <input
          name="email"
          value={student.email || ""}
          onChange={handleChange}
        />

        {/* Multi-select for classes */}
        <label>Classes</label>
        <select
          multiple
          value={student.classes || []}
          onChange={handleClassesChange}
        >
          {classList.map((cls) => (
            <option key={cls.id} value={cls.name}>
              {cls.name}
            </option>
          ))}
        </select>

        <div className="form-actions">
          {/* Create button: POST new student */}
          <button
            className="btn btn-create"
            type="button"
            onClick={() => {
              createStudent(student);
              setStudent(blankStudent);
            }}
          >
            Create Student
          </button>

          {/* Update button: PUT existing student */}
          <button
            className="btn btn-update"
            type="button"
            onClick={() => {
              updateStudent(student);
              setStudent(blankStudent);
            }}
          >
            Update Student
          </button>

          {/* Dropdown to select a class to add via PATCH */}
          <select
            value={newClass}
            onChange={(e) => setNewClass(e.target.value)}
          >
            <option value="">Select class to add</option>
            {classList.map((cls) => (
              <option key={cls.id} value={cls.name}>
                {cls.name}
              </option>
            ))}
          </select>

          {/* Add Class button: PATCH student.classes */}
          <button
            className="btn btn-add"
            type="button"
            onClick={() => {
              addClassToStudent(student.id, newClass);
              setNewClass("");
            }}
          >
            Add Class
          </button>

          {/* Reset button: clears the form */}
          <button
            className="btn btn-reset"
            type="button"
            onClick={() => setStudent(blankStudent)}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}

export default PersonForm;
