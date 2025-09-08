import React, { useState, useEffect } from "react";
import axios from "axios";

const Session = () => {
  const [form, setForm] = useState({
    name: "",
    description: "",
  });

  const [data, setData] = useState([]);
  const [editForm, setEditForm] = useState(false);
  const [id, setId] = useState({ id: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editForm) {
        const res = await axios.put(
          `http://localhost:5000/api/session/${id.id}`,
          form
        );
        if (res) {
          alert("Session Updated Successfully");
          handleFetch();
          resetForm();
        }
      } else {
        const res = await axios.post("http://localhost:5000/api/session", form);
        if (res) {
          alert("Session Added Successfully");
          handleFetch();
          resetForm();
        }
      }
    } catch (error) {
      alert("Sorry, Try Again Later");
    }
  };

  const handleFetch = async () => {
    const res = await axios.get("http://localhost:5000/api/session");
    setData(res.data.data);
  };

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:5000/api/session/${id}`);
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
    setId({ id: item._id });
    setEditForm(true);
  };

  const resetForm = () => {
    setForm({ name: "", description: "" });
    setEditForm(false);
    setId({ id: "" });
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
  Sessions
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
      <div className="card mt-2 shadow-lg border-0" style={{ width: "1200px", borderRadius: "15px" }}>
        <div className="card-body">
<form method="post" onSubmit={handleSubmit}>
  <div className="row">
    <div className="col-sm-12 mb-3">
      <label htmlFor="name" className="form-label fw-semibold">Enter Session Name</label>
      <div className="form-floating">
        <input
          type="text"
          name="name"
          id="name"
          value={form.name}
          className="form-control shadow-sm"
          placeholder="Session Name"
          onChange={handleChange}
          required
          style={{ borderRadius: "10px", border: "1px solid #ccc" }}
        />
        <label htmlFor="name">Session Name</label>
      </div>
    </div>

    <div className="col-sm-12 mb-3">
      <label htmlFor="description" className="form-label fw-semibold">Description</label>
      <div className="form-floating">
        <textarea
          name="description"
          id="description"
          className="form-control shadow-sm"
          placeholder="Write session description"
          value={form.description}
          onChange={handleChange}
          rows="4"
          required
          style={{ height: "150px", borderRadius: "10px", border: "1px solid #ccc" }}
        ></textarea>
        <label htmlFor="description">Description</label>
      </div>
    </div>

    <div className="col-sm-12">
      <button
        type="submit"
        className="form-control fw-semibold text-white"
        style={{
          background: "linear-gradient(to right, #6a11cb, #2575fc)",
          border: "none",
          borderRadius: "10px",
          padding: "12px",
          fontSize: "16px"
        }}
      >
        Add Session
      </button>
    </div>
  </div>
</form>

        </div>
      </div>

      {/* Table Card */}
      <div
        className="card mt-4 shadow-lg border-0"
        style={{ width: "1200px", borderRadius: "15px" }}
      >
        <div className="card-body">
          <h3 className="fw-bold text-center" style={{ color: "#2c3e50" }}>Session List</h3>
          <div className="table-responsive mt-3">
            <table className="table table-hover text-center align-middle rounded">
              <thead style={{
                background: "linear-gradient(to right, #6a11cb, #2575fc)",
                color: "white"
              }}>
                <tr>
                  <th>S.No.</th>
                  <th>Session Name</th>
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
</div>

  );
};

export default Session;
