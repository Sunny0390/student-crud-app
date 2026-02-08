import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Home = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/students")
      .then((res) => setStudents(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleDelete = (id) => {
    axios
      .delete(`http://localhost:5000/students/${id}`)
      .then(() => setStudents(students.filter((s) => s.id !== id)))
      .catch((err) => console.log(err));
  };

  return (
    <div className="container-fluid bg-primary vh-100 vw-100 p-4">
      <div className="d-flex justify-content-between mb-3">
        <h3 className="text-white">Students</h3>
        <Link to="/create" className="btn btn-success">
          Add Student
        </Link>
      </div>

      <table className="table table-bordered bg-white">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.length > 0 ? (
            students.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.age}</td>
                <td>{student.gender}</td>
                <td>
                  <Link
                    className="btn btn-info btn-sm mx-1"
                    to={`/read/${student.id}`}
                  >
                    Read
                  </Link>
                  <Link
                    className="btn btn-warning btn-sm mx-1"
                    to={`/edit/${student.id}`}
                  >
                    Edit
                  </Link>
                  <button
                    className="btn btn-danger btn-sm mx-1"
                    onClick={() => handleDelete(student.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No students found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Home;
