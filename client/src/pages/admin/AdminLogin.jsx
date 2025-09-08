import { useState } from "react";
import axios from "axios";

const AdminLogin = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await axios.post("http://localhost:5000/api/admin/login", form);
    if (res.data.message === "Login Successfully") {
      localStorage.setItem("role", res.data.admin.role);
      localStorage.setItem("email", res.data.admin.email);
      window.location.href = "/admin";
    } else {
      window.alert("Your email or password are incorrect");
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(135deg, #424874, #A6B1E1)",
      }}
    >
      <div
        className="d-flex shadow-lg overflow-hidden"
        style={{
          borderRadius: "20px",
          width: "900px",
           height:"430px",
          maxWidth: "95%",
          backgroundColor: "#fff",
        }}
      >
        {/* Left Side - Welcome Text */}
        <div
          className="p-5 d-flex flex-column justify-content-center text-white"
          style={{
            background: "linear-gradient(135deg, #667eea, #764ba2)",
            flex: 1,
          }}
        >
          <h2 className="fw-bold mb-3">
            <i className="fa-solid fa-user-shield me-2"></i>
            Welcome, Admin
          </h2>
          <p style={{ lineHeight: "1.6" }}>
            Manage your dashboard securely and efficiently.  
            Access your admin tools, monitor activity, and keep everything running smoothly.
          </p>
        </div>

        {/* Right Side - Login Form */}
        <div className="p-5" style={{ flex: 1 }}>
          <h3
            className="text-center mb-4 fw-bold"
            style={{ color: "#34495e" }}
          >
          <u> Admin Login</u>
          </h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="Email" className="form-label fw-semibold">
                <i className="fa-solid fa-envelope me-2"></i>Email Address
              </label>
              <input
                type="email"
                id="Email"
                name="email"
                className="form-control py-2"
                placeholder="Enter your email"
                required
                style={{
                  border: "1px solid #d0d7de",
                  borderRadius: "10px",
                  backgroundColor: "#fff",
                }}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="Password" className="form-label fw-semibold">
                <i className="fa-solid fa-lock me-2"></i>Password
              </label>
              <input
                type="password"
                id="Password"
                name="password"
                className="form-control py-2"
                placeholder="Enter your password"
                required
                style={{
                  border: "1px solid #d0d7de",
                  borderRadius: "10px",
                  backgroundColor: "#fff",
                }}
                onChange={handleChange}
              />
            </div>
            <div className="d-flex justify-content-center">
              <button
                type="submit"
                className="btn w-100 py-2"
                style={{
                  background: "linear-gradient(90deg, #667eea, #764ba2)",
                  border: "none",
                  borderRadius: "25px",
                  color: "white",
                  fontWeight: "bold",
                  letterSpacing: "0.5px",
                  transition: "0.3s",
                }}
                onMouseOver={(e) => (e.target.style.opacity = "0.9")}
                onMouseOut={(e) => (e.target.style.opacity = "1")}
              >
                <i className="fa-solid fa-right-to-bracket me-2"></i>
                Login
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
