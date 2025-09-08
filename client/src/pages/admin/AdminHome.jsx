import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [examCount, setExamCount] = useState(0);
  const [examineeCount, setExamineeCount] = useState(0);
  const [subjectCount, setSubjectCount] = useState(0);
  const [recentExams, setRecentExams] = useState([]);

  const fetchDashboardData = async () => {
    try {
      const [examsRes, examineesRes, subjectsRes] = await Promise.all([
        axios.get('http://localhost:5000/api/exam'),
        axios.get('http://localhost:5000/api/examinee'),
        axios.get('http://localhost:5000/api/subject'),
      ]);

      setExamCount(examsRes.data.data.length);
      setExamineeCount(examineesRes.data.data.length);
      setSubjectCount(subjectsRes.data.data.length);

      // Dummy fallback data
      const fallbackExams = [
        { examName: "Math Final", date: "2025-08-20", status: "Completed", totalMarks: 100 },
        { examName: "Science Quiz", date: "2025-08-22", status: "Scheduled", totalMarks: 50 },
        { examName: "English Midterm", date: "2025-08-25", status: "Scheduled", totalMarks: 75 },
        { examName: "History Test", date: "2025-08-18", status: "Completed", totalMarks: 60 },
        { examName: "Computer Lab", date: "2025-08-15", status: "Completed", totalMarks: 40 },
      ];

      const sortedExams = [...examsRes.data.data].sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );

      setRecentExams(sortedExams.length > 0 ? sortedExams.slice(0, 5) : fallbackExams);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif", background: '#f4f6fc', minHeight: '100vh', padding: '30px' }}>
      
      {/* Topbar */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold" style={{ color: '#382cbdff' }}>📊 Dashboard Overview</h2>
        <span className="text-muted">Welcome Admin</span>
      </div>

      {/* Stat Cards */}
      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="p-4 rounded-4 text-white shadow-lg border border-light" style={{ background: 'linear-gradient(135deg, #a78bfa, #6366f1)' }}>
            <h6 className="mb-2">Total Exams</h6>
            <h2 className="fw-bold">{examCount || 2}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="p-4 rounded-4 text-white shadow-lg border border-light" style={{ background: 'linear-gradient(135deg, #fca5a5, #f43f5e)' }}>
            <h6 className="mb-2">Total Examinees</h6>
            <h2 className="fw-bold">{examineeCount || 6}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="p-4 rounded-4 text-white shadow-lg border border-light" style={{ background: 'linear-gradient(135deg, #6ee7b7, #059669)' }}>
            <h6 className="mb-2">Total Subjects</h6>
            <h2 className="fw-bold">{subjectCount || 3}</h2>
          </div>
        </div>
      </div>

      {/* Recent Exams */}
      <div className="card shadow-lg border-0 rounded-4">
        <div className="card-header bg-white border-bottom">
          <h5 className="fw-semibold mb-0 text-primary"><u>Recent Exams</u></h5>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover table-bordered mb-0 text-center align-middle">
              <thead className="table-primary text-dark fw-bold">
                <tr>
                  <th>Exam Name</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Total Marks</th>
                </tr>
              </thead>
              <tbody>
                {recentExams.length > 0 ? (
                  recentExams.map((exam, index) => (
                    <tr key={index}>
                      <td>{exam.examName}</td>
                      <td>{new Date(exam.date).toLocaleDateString()}</td>
                      <td>
                        <span className={`badge px-3 py-2 ${exam.status === 'Scheduled' ? 'bg-warning text-dark' : 'bg-success'}`}>
                          {exam.status}
                        </span>
                      </td>
                      <td>{exam.totalMarks}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center py-3 text-muted">
                      No recent exams found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;
