import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const Read = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/students/${id}`)
      .then((res) => setStudent(res.data))
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="text-white p-4">Loading...</p>;
  if (!student)
    return (
      <div className="p-4 text-white">
        <p>Student not found!</p>
        <Link to="/" className="btn btn-success">
          Back
        </Link>
      </div>
    );

  return (
    <div className="container-fluid vw-100 vh-100 bg-primary p-4">
      <h3 className="text-white mb-3">Student Details</h3>
      <Link to="/" className="btn btn-success mb-3">
        Back
      </Link>

      <ul className="list-group w-50">
        <li className="list-group-item">
          <b>ID:</b> {student.id}
        </li>
        <li className="list-group-item">
          <b>Name:</b> {student.name}
        </li>
        <li className="list-group-item">
          <b>Email:</b> {student.email}
        </li>
        <li className="list-group-item">
          <b>Age:</b> {student.age}
        </li>
        <li className="list-group-item">
          <b>Gender:</b> {student.gender}
        </li>
      </ul>
    </div>
  );
};

export default Read;
