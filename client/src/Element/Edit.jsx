import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";

const Edit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [values, setValues] = useState({
    name: "",
    email: "",
    age: "",
    gender: "",
  });

  useEffect(() => {
    axios
      .get(`http://localhost:5000/students/${id}`)
      .then((res) => setValues(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:5000/students/${id}`, values)
      .then(() => navigate("/"))
      .catch((err) => console.log(err));
  };

  return (
    <div className="container vh-100 vw-100 bg-primary d-flex justify-content-center align-items-center">
      <div className="bg-white p-4 rounded w-50">
        <h3>Edit Student</h3>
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
              onChange={(e) =>
                setValues({ ...values, gender: e.target.value })
              }
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Update Student
          </button>
        </form>
      </div>
    </div>
  );
};

export default Edit;
