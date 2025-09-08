import React, { useEffect, useState } from "react";
import axios from 'axios';

const Registration = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    number: '',
    address: '',
    password: '',
    college: '',
    qualification: '',
    session: '',
  });

  const [sessions, setSessions] = useState([]);

  const handlefetch = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/session");
      setSessions(res.data.data);
    } catch (er) {
      console.log(er);
    }
  }

  useEffect(() => {
    handlefetch();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/examinee', formData);
      alert('Examinee Registered!');
      setFormData({
        name: '',
        email: '',
        number: '',
        address: '',
        password: '',
        college: '',
        qualification: '',
        session: '',
      });
    } catch (error) {
      console.error('Submission error:', error);
      alert("Failed to Register");
    }
  }

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(135deg, rgba(38, 38, 100, 0.85), rgba(92, 92, 153, 0.85))",
        fontFamily: "'Poppins', sans-serif",
        padding: "30px"
      }}
    >
      <div className="container">
        <div className="row my-5">
          <div className="col-lg-10 mx-auto">
            <div
              className="card border-0 shadow-lg p-4"
              style={{
                borderRadius: "25px",
                background: "#ffffffef",
                boxShadow: "0 12px 30px rgba(0, 0, 0, 0.1)",
              }}
            >
              <div className="mb-4 text-center">
                <h2 className="fw-bold" style={{ color: "#4338ca" }}><u><u>Sign Up Here</u></u></h2>
                <p className="text-muted mb-0">Please fill this form to register.</p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="row g-3 mb-3">
                  <div className="col-md-12">
                    <input
                      type="text" name="name" value={formData.name} onChange={handleChange} required
                      className="form-control bg-light border-0 shadow-sm"
                      placeholder="Full Name"
                    />
                  </div>
                </div>

                <div className="row g-3 mb-3">
                  <div className="col-md-12">
                    <input
                      type="email" name="email" value={formData.email} onChange={handleChange} required
                      className="form-control bg-light border-0 shadow-sm"
                      placeholder="Email Address"
                    />
                  </div>
                </div>

                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <input
                      type="tel" name="number" value={formData.number} onChange={handleChange} required
                      className="form-control bg-light border-0 shadow-sm"
                      placeholder="Phone Number"
                    />
                  </div>
                  <div className="col-md-6">
                    <select
                      name="session"
                      className="form-control bg-light border-0 shadow-sm form-select"
                      value={formData.session}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Session</option>
                      {sessions.map((item) => (
                        <option value={item._id} key={item._id}>{item.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="row g-3 mb-3">
                  <div className="col-md-12">
                    <input
                      type="password" name="password" value={formData.password} onChange={handleChange} required
                      className="form-control bg-light border-0 shadow-sm"
                      placeholder="Password"
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <textarea
                    name="address" value={formData.address} onChange={handleChange} required
                    className="form-control bg-light border-0 shadow-sm"
                    placeholder="Address"
                    rows="3"
                  ></textarea>
                </div>

                <div className="mb-3">
                  <input
                    type="text" name="college" value={formData.college} onChange={handleChange} required
                    className="form-control bg-light border-0 shadow-sm"
                    placeholder="College Name"
                  />
                </div>

                <div className="mb-3">
                  <input
                    type="text" name="qualification" value={formData.qualification} onChange={handleChange} required
                    className="form-control bg-light border-0 shadow-sm"
                    placeholder="Qualification"
                  />
                </div>

                <div className="text-center">
                  <button
                    type="submit"
                    className="btn btn-primary px-4 py-2 rounded-pill shadow-sm"
                    style={{
                      background: "linear-gradient(to right, #6366f1, #4338ca)",
                      border: "none",
                      fontWeight: "bold"
                    }}
                  >
                    Register Here
                  </button>
                </div>
              </form>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Registration;
