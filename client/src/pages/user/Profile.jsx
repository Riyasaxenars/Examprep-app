import React, { useState } from "react";

const Profile = () => {
  const [profile, setProfile] = useState({
    name: "Rohit Singh",
    email: "rohit123@gmail.com",
    course: "B.Tech (CSE)",
    joined: "Aug 2025",
    gender: "male", // default
    avatar: "", // custom upload
  });

  const [isEditing, setIsEditing] = useState(false);
  const [tempProfile, setTempProfile] = useState(profile);

  // Default avatar if no upload
  const avatar =
    tempProfile.avatar ||
    (profile.gender === "male"
      ? "https://bootdey.com/img/Content/avatar/avatar7.png"
      : "https://bootdey.com/img/Content/avatar/avatar3.png");

  // Handle file upload
  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setTempProfile({ ...tempProfile, avatar: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle save
  const handleSave = () => {
    setProfile(tempProfile);
    setIsEditing(false);
  };

  // Exam stats
  const totalExams = 12;
  const completedExams = 8;
  const progressPercent = Math.round((completedExams / totalExams) * 100);

  return (
    <div
      className="d-flex align-items-center justify-content-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #4f4fd6, #74b9ff)",
        padding: "40px",
      }}
    >
      <div
        className="container"
        style={{
          maxWidth: "1000px",
          background: "#fff",
          borderRadius: "20px",
          padding: "40px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
          color: "#333",
        }}
      >
        <div className="row align-items-center">
          {/* Left Side - Profile Info */}
          <div className="col-md-4 text-center mb-4 mb-md-0">
            <img
              src={avatar}
              alt="Profile"
              style={{
                width: "160px",
                height: "160px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "5px solid #4f4fd6",
                transition: "0.3s",
              }}
            />
            <h2 className="mt-3">{profile.name}</h2>
            <p className="text-muted">🎓 Student | Examination Portal</p>

            {isEditing && (
              <div className="mb-3">
                <label className="form-label fw-bold">Upload Avatar</label>
                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                />
              </div>
            )}

            {!isEditing ? (
              <button
                className="btn btn-outline-primary btn-sm mt-2"
                style={{ borderRadius: "25px" }}
                onClick={() => {
                  setTempProfile(profile);
                  setIsEditing(true);
                }}
              >
                ✏️ Edit Profile
              </button>
            ) : (
              <div className="mt-3">
                <button
                  className="btn btn-success btn-sm me-2"
                  style={{ borderRadius: "25px" }}
                  onClick={handleSave}
                >
                  💾 Save
                </button>
                <button
                  className="btn btn-secondary btn-sm"
                  style={{ borderRadius: "25px" }}
                  onClick={() => setIsEditing(false)}
                >
                  ❌ Cancel
                </button>
              </div>
            )}
          </div>

          {/* Right Side - Profile Details */}
          <div className="col-md-8">
            <h4 className="fw-bold mb-3">Profile Information</h4>

            {!isEditing ? (
              <>
                <span className="badge bg-primary me-2">
                  📧 {profile.email}
                </span>
                <span className="badge bg-success me-2">
                  🎓 {profile.course}
                </span>
                <span className="badge bg-warning text-dark">
                  📅 Joined {profile.joined}
                </span>
              </>
            ) : (
              <div>
                <div className="mb-2">
                  <label className="form-label fw-bold">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={tempProfile.name}
                    onChange={(e) =>
                      setTempProfile({ ...tempProfile, name: e.target.value })
                    }
                  />
                </div>

                <div className="mb-2">
                  <label className="form-label fw-bold">Gender</label>
                  <select
                    className="form-control"
                    value={tempProfile.gender}
                    onChange={(e) =>
                      setTempProfile({
                        ...tempProfile,
                        gender: e.target.value,
                      })
                    }
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>

                <div className="mb-2">
                  <label className="form-label fw-bold">Course</label>
                  <input
                    type="text"
                    className="form-control"
                    value={tempProfile.course}
                    onChange={(e) =>
                      setTempProfile({
                        ...tempProfile,
                        course: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="mb-2">
                  <label className="form-label fw-bold">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={tempProfile.email}
                    onChange={(e) =>
                      setTempProfile({
                        ...tempProfile,
                        email: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="mb-2">
                  <label className="form-label fw-bold">Joined</label>
                  <input
                    type="text"
                    className="form-control"
                    value={tempProfile.joined}
                    onChange={(e) =>
                      setTempProfile({
                        ...tempProfile,
                        joined: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
            )}

            {/* Exam Stats */}
            <div className="row text-center mt-4">
              <div className="col-md-4 mb-3">
                <div
                  className="p-3 shadow-sm rounded stat-card"
                  style={{
                    background: "#f0f4ff",
                    transition: "0.3s",
                    cursor: "pointer",
                  }}
                >
                  <h5>{totalExams}</h5>
                  <p className="text-muted">Total Exams</p>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div
                  className="p-3 shadow-sm rounded stat-card"
                  style={{
                    background: "#e8f9e9",
                    transition: "0.3s",
                    cursor: "pointer",
                  }}
                >
                  <h5>{completedExams}</h5>
                  <p className="text-muted">Completed</p>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div
                  className="p-3 shadow-sm rounded stat-card"
                  style={{
                    background: "#fff4e6",
                    transition: "0.3s",
                    cursor: "pointer",
                  }}
                >
                  <h5>{totalExams - completedExams}</h5>
                  <p className="text-muted">Upcoming</p>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-3">
              <label className="fw-bold">📊 Exam Progress</label>
              <div className="progress" style={{ height: "20px" }}>
                <div
                  className="progress-bar bg-success"
                  role="progressbar"
                  style={{ width: `${progressPercent}%` }}
                >
                  {progressPercent}%
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="d-flex gap-3 mt-4">
              <button
                className="btn btn-primary flex-grow-1"
                style={{ borderRadius: "25px" }}
              >
                📘 View Exams
              </button>
              <button
                className="btn btn-danger flex-grow-1"
                style={{ borderRadius: "25px" }}
              >
                🚪 Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Hover animation style */}
      <style>
        {`
          .stat-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 20px rgba(0,0,0,0.2);
          }
        `}
      </style>
    </div>
  );
};

export default Profile;
