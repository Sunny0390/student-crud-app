import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const Create = () => {
  const [values, setValues] = useState({
    name: "",
    email: "",
    age: "",
    gender: "",
  });

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:5000/students", values)
      .then(() => navigate("/"))
      .catch((err) => console.log(err));
  };

  return (
    <div className="container vh-100 vw-100 bg-primary d-flex justify-content-center align-items-center">
      <div className="bg-white p-4 rounded w-50">
        <h3>Add Student</h3>
        <Link to="/" className="btn btn-success mb-3">
          Back
        </Link>

        <form onSubmit={handleSubmit}>
          <div className="form-group mb-3">
            <label>Name</label>
            <input
              type="text"
              className="form-control"
              value={values.name}
              onChange={(e) => setValues({ ...values, name: e.target.value })}
            />
          </div>

          <div className="form-group mb-3">
            <label>Email</label>
            <input
              type="email"
              className="form-control"
              value={values.email}
              onChange={(e) => setValues({ ...values, email: e.target.value })}
            />
          </div>

          <div className="form-group mb-3">
            <label>Age</label>
            <input
              type="number"
              className="form-control"
              value={values.age}
              onChange={(e) => setValues({ ...values, age: e.target.value })}
            />
          </div>

          <div className="form-group mb-3">
            <label>Gender</label>
            <input
              type="text"
              className="form-control"
              value={values.gender}
              onChange={(e) => setValues({ ...values, gender: e.target.value })}
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Add Student
          </button>
        </form>
      </div>
    </div>
  );
};

export default Create;
