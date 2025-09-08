import React, { useState, useEffect } from "react";
import axios from "axios";

const Subject = () => {
  const [form, setForm] = useState({
    name: "",
    description: "",
  });

  const [data, setData] = useState([]);
  const [editForm, setEditForm] = useState(false);
  const [id, setId] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editForm) {
        const res = await axios.put(
          `http://localhost:5000/api/subject/${id}`,
          form
        );
        if (res) {
          alert("Subject Updated Successfully");
          handleFetch();
          resetForm();
        }
      } else {
        const res = await axios.post("http://localhost:5000/api/subject", form);
        if (res) {
          alert("Subject Added Successfully");
          handleFetch();
          resetForm();
        }
      }
    } catch (error) {
      alert("Sorry, Try Again Later");
    }
  };

  const handleFetch = async () => {
    const res = await axios.get("http://localhost:5000/api/subject");
    setData(res.data.data);
  };

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:5000/api/subject/${id}`);
      if (res) {
        alert("Deleted Successfully");
        handleFetch();
      }
    } catch (err) {
      alert("Try Again Later");
    }
  };

  const handleEdit = (item) => {
    setForm({
      name: item.name,
      description: item.description,
    });
    setId( item._id );
    setEditForm(true);
  };

  const resetForm = () => {
    setForm({ name: "", description: "" });
    setEditForm(false);
    setId("" );
  };

  useEffect(() => {
    handleFetch();
  }, []);

  return (
    <div className="container-fluid">
      {/* Main Page Heading */}
<h1 
  className="fw-bold text-center mt-3 position-relative d-inline-block" 
  style={{
    background: "linear-gradient(to right, #6a11cb, #2575fc)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    fontSize: "3rem",
    letterSpacing: "2px",
    textShadow: "1px 1px 3px rgba(0,0,0,0.2)"
  }}
>
  Subjects
  <span 
    style={{
      display: "block",
      height: "4px",
      width: "60%",
      margin: "8px auto 0",
      background: "linear-gradient(to right, #6a11cb, #2575fc)",
      borderRadius: "2px"
    }}
  ></span>
</h1>

  <div className="row mt-1 justify-content-center">
    <div className="col-auto d-flex flex-column align-items-center">

      {/* Form Card */}
      <div
        className="card shadow-sm"
        style={{
          width: "1200px",
          borderRadius: "15px",
          border: "1px solid #ddd",
          backgroundColor: "#ffffff"
        }}
      >
        <div className="card-body">
          <form method="post" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="name" className="form-label fw-semibold">Enter Subject Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                placeholder="Subject name"
                className="form-control shadow-sm"
                onChange={handleChange}
                required
                style={{ borderRadius: "10px", border: "1px solid #ccc" }}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="description" className="form-label fw-semibold">Description</label>
              <textarea
                name="description"
                onChange={handleChange}
                className="form-control shadow-sm"
                placeholder="Write description..."
                value={form.description}
                rows="4"
                required
                style={{ borderRadius: "10px", border: "1px solid #ccc" }}
              ></textarea>
            </div>

            <button
              type="submit"
              className="form-control fw-semibold text-white"
              style={{
                background: "linear-gradient(to right, #6a11cb, #2575fc)",
                border: "none",
                borderRadius: "10px",
                padding: "10px",
                fontSize: "16px"
              }}
            >
              Add Subject Here
            </button>
          </form>
        </div>
      </div>

      {/* Table Card */}
      <div
        className="card mt-4 shadow-sm"
        style={{
          width: "1200px",
          borderRadius: "15px",
          border: "1px solid #ddd",
          backgroundColor: "#ffffff"
        }}
      >
        <div className="card-body">
          <h3 className="fw-bold text-dark text-center mb-3">Subject List</h3>
          <table className="table table-bordered text-center">
            <thead className="table-primary">
              <tr>
                <th>S.No.</th>
                <th>Subject Name</th>
                <th>Description</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, i) => (
                <tr key={item._id}>
                  <td>{i + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.description}</td>
                  <td>{new Date(item.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-primary me-2"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => handleDelete(item._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  </div>
</div>

  );
};

export default Subject;
