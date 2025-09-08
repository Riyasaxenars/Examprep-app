import React, { useState } from "react";
import axios from "axios";
import bg from "../assets/images/bg.jpg";

const Login = () => {
  const [data, formData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    formData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await axios.post('http://localhost:5000/api/examinee/login', data);
    console.log(res.data.message);
    if (res.data.message === "Login successfully") {
      localStorage.setItem("userRole", res.data.user.role);
      localStorage.setItem("userEmail", res.data.user.email);
      localStorage.setItem("userId", res.data.user.id);
      window.location.href = '/userdash/';
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center"
      style={{
        backgroundImage: `linear-gradient(rgba(38, 38, 100, 0.85), rgba(92, 92, 153, 0.85)), url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="container">
        <div className="row justify-content-center align-items-center">
          {/* Left Side Text */}
          <div className="col-md-6 d-none d-md-block text-white">
            <h1 className="fw-bold display-4 mb-3">
              Welcome to <span className="text-warning">ExamPrep</span>
            </h1>
            <h5 className="mb-4">Prepare. Practice. Perform.</h5>
            <p className="lead">
              Your all-in-one solution to mastering exams.<br />
              Access top questions, track your progress, and achieve academic success.
            </p>
          </div>

          {/* Right Side Login Card */}
          <div className="col-md-6 col-lg-5">
            <div
              className="card shadow-lg p-4 border-0"
              style={{
                borderRadius: "20px",
                background: "linear-gradient(135deg, #f0f4ff, #dce3ff)", // your light purple/blue theme
                border: "2px solid #5C5C99",
              }}
            >
              <h2 className="text-center mb-4 text-dark fw-bold">User Login  <i className="fa-solid fa-user"></i></h2>
              <form onSubmit={handleSubmit}>
                {/* Email Field */}
                <div className="mb-3">
                  <label htmlFor="Email" className="form-label fw-semibold text-dark">
                      <i className="fa-solid fa-envelope me-2"></i> Email Address
                  </label>
                  <input
                    type="email"
                    id="Email"
                    name="email"
                    className="form-control py-2"
                    placeholder="Enter your email"
                    onChange={handleChange}
                    required
                    style={{
                      border: "1px solid #b3c7ff",
                      borderRadius: "10px",
                    }}
                  />
                </div>

                {/* Password Field */}
                <div className="mb-3">
                  <label htmlFor="Password" className="form-label fw-semibold text-dark">
                     <i className="fa-solid fa-lock me-2"></i> Password
                  </label>
                  <input
                    type="password"
                    id="Password"
                    name="password"
                    className="form-control py-2"
                    placeholder="Enter your password"
                    onChange={handleChange}
                    required
                    style={{
                      border: "1px solid #b3c7ff",
                      borderRadius: "10px",
                    }}
                  />
                </div>

                {/* Login Button */}
                <div className="d-grid mb-3">
                  <button
                    type="submit"
                    className="btn fw-semibold py-2 rounded-pill"
                    style={{
                      background: "linear-gradient(to right, #5C5C99, #667aff)",
                      color: "#fff",
                      border: "none",
                    }}
                  >
                    Login
                  </button>
                </div>

                {/* Signup Link */}
                <div className="text-center">
                  <span className="text-muted">Don't have an account? </span>
                  <a
                    href="/register"
                    className="text-primary fw-semibold text-decoration-none"
                  >
                    Sign Up
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
