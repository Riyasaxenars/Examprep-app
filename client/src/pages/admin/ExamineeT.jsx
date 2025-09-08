import React, { useState, useEffect } from "react";
import axios from "axios";

const Examinee = () => {
  const [data, setData] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    college: "",
    qualification: "",
    address: "",
    number: "",
  });

  const [id, setId] = useState("");
  const [editForm, setEditForm] = useState(false);

  const handlefetch = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/examinee");
      setData(res.data.data);
    } catch (err) {
      console.error("Fetch error", err);
    }
  };

  useEffect(() => {
    handlefetch();
  }, []);

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:5000/api/examinee/${id}`);
      if (res) {
        alert("Deleted Successfully");
        handlefetch();
      }
    } catch (err) {
      alert("Try Again Later");
    }
  };

  const handleEdit = (item) => {
    setForm({
      name: item.name,
      email: item.email,
      college: item.college,
      qualification: item.qualification,
      address: item.address,
      number: item.number,
    });
    setId(item._id);
    setEditForm(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/examinee/${id}`, form);
      alert("Updated Successfully");
      setEditForm(false);
      setForm({
        name: "",   
        email: "",
        college: "",
        qualification: "",
        address: "",
        number: "",
      });
      handlefetch();
    } catch (err) {
      console.error("Update failed", err);
      alert("Update Failed");
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow">
        <div className="card-body">
          <h3 className="fw-bold mb-4 text-primary">
            {editForm ? "Edit Examinee" : "Examinee Details"}
          </h3>

          {editForm && (
            <form onSubmit={handleUpdate}>
              <div className="row">
                {["name", "email", "college", "qualification", "address", "number"].map((field) => (
                  <div className="col-md-6 mb-3" key={field}>
                    <label className="form-label text-capitalize">{field}</label>
                    <input
                      type="text"
                      className="form-control"
                      name={field}
                      value={form[field]}
                      onChange={handleChange}
                      required
                    />
                  </div>
                ))}
              </div>
              <div className="d-flex justify-content-end">
                <button type="submit" className="btn btn-success me-2">
                  Update
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setEditForm(false);
                    setForm({
                      name: "",
                      email: "",
                      college: "",
                      qualification: "",
                      address: "",
                      number: "",
                    });
                  }}
                >
                  Cancel
                </button>
              </div>
              <hr />
            </form>
          )}

          <table className="table table-bordered table-hover text-center mt-3">
            <thead className="table-primary">
              <tr>
                <th>S.No.</th>
                <th>Name</th>
                <th>Email</th>
                <th>College</th>
                <th>Qualification</th>
                <th>Address</th>
                <th>Number</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, i) => (
                <tr key={item._id}>
                  <td>{i + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.college}</td>
                  <td>{item.qualification}</td>
                  <td>{item.address}</td>
                  <td>{item.number}</td>
                  <td>
                    <button className="btn btn-sm btn-success me-2" onClick={() => handleEdit(item)}>
                      Edit
                    </button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {data.length === 0 && (
                <tr>
                  <td colSpan="8">No Data Available</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Examinee;
