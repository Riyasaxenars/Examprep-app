import { useState } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import Home from "./pages/home";
import Registration from "./pages/Registration";
import Login from "./pages/Login";
import Dashboard from "./pages/admin/Dashboard";
import Session from "./pages/admin/Session";
import SuBJECT from "./pages/admin/SuBJECT.JSX";
import ExamineeT from "./pages/admin/ExamineeT";
import AdminLogin from "./pages/admin/AdminLogin";
import UserDashboard from "./pages/user/UserDashboard";
import QuestionBank from "./pages/admin/QuestionBank";
import Examination from "./pages/admin/Examination";
import Reportgeneration from "./pages/admin/Reportgeneration";

import ContactUs from "./pages/admin/ContactUs";
import MyExams from "./pages/user/MyExams";
import Profile from "./pages/user/Profile";
import Contactus from "./pages/user/Contactus";
import GetExam from "./pages/user/GetExam";
import Password from "./pages/admin/Password";
import ChangePassword from "./pages/user/ChangePassword";
import ExamResultsDeclaration from "./pages/admin/ExamResultsDeclaration";
import Result from "./pages/user/Result";
import AdminHome from "./pages/admin/AdminHome";
import UserHome from "./pages/user/UserHome";

function App() {
  return (
    <>
      <Router>
        <Routes>
          {/*registration route*/}
          <Route path='*' element={<Registration/>}></Route>
          <Route path="/" element={<Login />}></Route>
          <Route path="/register" element={<Registration />}></Route>
          {/* admin rout*/}
          <Route path="/adlogin" element={<AdminLogin />}></Route>
          <Route path="/admin/" element={<Dashboard />}>
          <Route index element={<AdminHome/>}></Route>
            <Route path="session" element={<Session />}></Route>
            <Route path="subject" element={<SuBJECT />}></Route>
            <Route path="examineet" element={<ExamineeT />}></Route>
            <Route path="questionbank" element={< QuestionBank/>}></Route>
             <Route path="examination" element={< Examination/>}></Route>
             <Route path="rgen" element={< Reportgeneration/>}></Route>
              <Route path="result" element={< ExamResultsDeclaration/>}></Route>
               <Route path="contactus" element={<ContactUs/>}></Route>
               <Route path="password" element={<Password/>}></Route>
          </Route>

          
          <Route path="/userdash/" element={<UserDashboard />}>
          <Route index element={<UserHome/>}></Route>
          <Route path="exams" element={< MyExams/>}></Route>
          <Route path="profile" element={< Profile/>}></Route>
          <Route path="contus" element={< Contactus/>}></Route>
          <Route path="getexam/:id" element={<GetExam/>}></Route>
          <Route path="change" element={<ChangePassword/>}></Route>
          <Route path="result" element={<Result/>}></Route>
        
          </Route>

          <Route path="/session" element={<Session />}></Route>
          <Route path="/subject" element={<SuBJECT />}></Route>
          <Route path="/examineet" element={<ExamineeT />}></Route>
          <Route path="/examination" element={< Examination/>}></Route>
         <Route path="/rgen" element={<Reportgeneration/>}></Route>
          
           <Route path="/contactus" element={< ContactUs/>}></Route>
          <Route path="/exams" element={< MyExams/>}></Route>
          <Route path="/profile" element={< Profile/>}></Route>
          <Route path="/contus" element={< Contactus/>}></Route>
          <Route path="/password" element={< Password/>}></Route>
          <Route path="/change" element={<ChangePassword/>}></Route>
        <Route path="/result" element={<Result/>}></Route>
<Route path="/result" element={< ExamResultsDeclaration/>}></Route>

        </Routes>
      </Router>
    </>
  );
}

export default App;
