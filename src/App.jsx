import { useState, useEffect } from "react";
import StudentList from "../component/StudentList";
import PersonForm from "../component/PersonForm";
import "./styles/App.css";
import { fetchData } from "../utils/fetchData";

// Template for a blank student object
const blankStudent = {
  id: "",
  name: "",
  age: "",
  email: "",
  classes: [],
};

function App() {
  // State for all students
  const [students, setStudents] = useState([]);
  // State for the student currently being edited
  const [studentToEdit, setStudentToEdit] = useState(blankStudent);
  // API base URL
  const apiUrl = "http://localhost:3000";
  // State for available classes
  const [classList, setClasses] = useState([]);

  // Helper to reload students from server
  function getStudents(callback) {
    fetchData(`${apiUrl}/students`, callback, "GET");
  }

  // Load students and classes when app starts
  useEffect(() => {
    getStudents((data) => setStudents(data || []));
    fetchData(`${apiUrl}/classes`, (data) => setClasses(data || []), "GET");
  }, []);

  // Delete student by id (DELETE request)
  function deleteStudentById(student) {
    if (!student || student.id === undefined || student.id === "") return;
    fetchData(
      `${apiUrl}/students/${student.id}`,
      () => {
        getStudents((data) => setStudents(data || []));
      },
      "DELETE"
    );
  }

  // Set student to edit (fills form)
  function editStudent(student) {
    setStudentToEdit(student);
  }

  // Create new student (POST request)
  function createStudent(student) {
    const payload = { ...student };
    if (!payload.id) delete payload.id; // let server assign id
    fetchData(
      `${apiUrl}/students`,
      () => getStudents((data) => setStudents(data || [])),
      "POST",
      payload
    );
  }

  // Update existing student (PUT request)
  function updateStudent(student) {
    if (!student.id) return;
    fetchData(
      `${apiUrl}/students/${student.id}`,
      () => getStudents((data) => setStudents(data || [])),
      "PUT",
      student
    );
  }

  // Add a class to a student (PATCH request)
  function addClassToStudent(studentId, newClass) {
    if (!newClass) return;
    const student = students.find((s) => Number(s.id) === Number(studentId));
    if (!student) return;
    const updatedClasses = Array.from(
      new Set([...(student.classes || []), newClass])
    );
    fetchData(
      `${apiUrl}/students/${studentId}`,
      () => getStudents((data) => setStudents(data || [])),
      "PATCH",
      { classes: updatedClasses }
    );
  }

  return (
    <div className="app-container">
      <h1>Student Management App</h1>
      {/* Form for creating/updating students */}
      <PersonForm
        blankStudent={blankStudent}
        studentToEdit={studentToEdit}
        createStudent={createStudent}
        updateStudent={updateStudent}
        addClassToStudent={addClassToStudent}
        classList={classList}
      />
      {/* Table of students */}
      <StudentList
        students={students}
        editStudent={editStudent}
        deleteStudentById={deleteStudentById}
      />
    </div>
  );
}

export default App;
