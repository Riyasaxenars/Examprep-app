import React, { useState } from "react";
import { Link, Outlet } from "react-router";

const UserDashboard = () => {
  const [collapsed, setCollapsed] = useState(false);

  const role=localStorage.getItem('userRole')
  if(role=="user"){
    var email=localStorage.getItem('UserEmail')
  }
  else{
    window.location.href='/'
  }

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    else if (hour < 17) return "Good Afternoon";
    else return "Good Evening";
  };

  return (
    <div className={`dashboard-container ${collapsed ? "collapsed" : ""}`}>
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h4>ExamPrep</h4>
        </div>
        <ul className="nav-links">
          <li>
            <div className="d-flex align-items-center gap-2">
              <i className="fa-solid fa-user"></i>
              <Link to="/userdash/profile" className="nav-link">
                Profile
              </Link>
            </div>
          </li>
          <li>
            <div className="d-flex align-items-center gap-2">
              <i className="fa-solid fa-book"></i>
              <Link to="/userdash/exams" className="nav-link">
                My Exams
              </Link>
            </div>
          </li>

          <li>
            <div className="d-flex align-items-center gap-2">
              <i className="fa-solid fa-trophy"></i>
              <Link to="/userdash/result" className="nav-link">
                Result
              </Link>
            </div>
          </li>
          <li>
            <div className="d-flex align-items-center gap-2">
              <i className="fa-solid fa-lock"></i>
              <Link to="/userdash/change" className="nav-link">
                Change Password
              </Link>
            </div>
          </li>
          <li>
            <div className="d-flex align-items-center gap-2">
              <i className="fa-solid fa-address-card"></i>
              <Link to="/userdash/contus" className="nav-link">
                Contact Us
              </Link>
            </div>
          </li>
          <li>
                      <div className="d-flex align-items-center gap-2">
                        <i className="fa-solid fa-arrow-right-from-bracket"></i>
                        <Link className="nav-link" onClick={()=>{
                          localStorage.removeItem('role')
                          localStorage.removeItem('email')
                          window.location.href='/'
                        }} >
                          Log out
                        </Link>
                      </div>
                    </li>
        
        </ul>
      </div>

      {/* Main Content */}
      <div className="main">
        <div className="topbar mb-4 d-flex justify-content-between align-items-center">
          <h4>{getGreeting()}!</h4>
          <h2>
            User Dashboard <i className="fa-solid fa-users fs-3"></i>
          </h2>
        </div>

        <div className="content">
          <Outlet />

          
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
