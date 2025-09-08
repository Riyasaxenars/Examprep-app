import React, { useState } from "react";
import { Link, Outlet } from "react-router";

const Dashboard = () => {
  const [collapsed, setCollapsed] = useState(false);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    else if (hour < 17) return "Good Afternoon";
    else return "Good Evening";
  };


  const role=localStorage.getItem('role')
  if(role=="admin"){
    var email=localStorage.getItem('email')
  }
  else{
    window.location.href='/adlogin'
  }

  return (
    <div className={`dashboard-container ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar">
        <div className="sidebar-header">
          <h4>
            ExamPrep<i class="fa-solid fa-user"></i>
          </h4>
        </div>
        <ul className="nav-links">
          <li>
            <div className="d-flex align-items-center gap-2">
              <i className="fa-solid fa-chart-bar"></i>
              <Link to="/admin/session" className="nav-link">
                Session
              </Link>
            </div>
          </li>
          <li>
            <div className="d-flex align-items-center gap-2">
              <i className="fa-solid fa-book"></i>
              <Link to="/admin/subject" className="nav-link">
                Subject
              </Link>
            </div>
          </li>
          <li>
            <div className="d-flex align-items-center gap-2">
              <i className="fa-solid fa-user"></i>
              <Link to="/admin/examineet" className="nav-link">
                ExamineeT
              </Link>
            </div>
          </li>
          <li>
            <div className="d-flex align-items-center gap-2">
              <i className="fa-solid fa-question"></i>
              <Link to="/admin/questionbank" className="nav-link">
                Question Bank
              </Link>
            </div>
          </li>
          <li>
            <div className="d-flex align-items-center gap-2">
              <i className="fa-solid fa-calendar-days"></i>
              <Link to="/admin/examination" className="nav-link">
                Examination
              </Link>
            </div>
          </li>
          <li>
            <div className="d-flex align-items-center gap-2">
             <i class="fa-solid fa-file"></i>
              <Link to="/admin/rgen" className="nav-link">
                Report Generation
              </Link>
            </div>
          </li>
          <li>
            <div className="d-flex align-items-center gap-2">
              <i className="fa-solid fa-trophy"></i>
              <Link to="/admin/result" className="nav-link">
                Result Declaration
              </Link>
            </div>
          </li>
          <li>
            <div className="d-flex align-items-center gap-2">
              <i className="fa-solid fa-lock"></i>
              <Link to="/admin/password" className="nav-link">
                Change Password
              </Link>
            </div>
          </li>
           <li>
            <div className="d-flex align-items-center gap-2">
              <i class="fa-solid fa-address-card"></i>
              <Link to="/admin/contactus" className="nav-link">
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
                window.location.href='/adlogin'
              }} >
                Log out
              </Link>
            </div>
          </li>
        </ul>
      </div>

      <div className="main">
        <div className="topbar">
          <h4>{getGreeting()}!</h4>
         
          <h2>Admin Dashboard</h2>
        </div>

        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
