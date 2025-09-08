import React, { useEffect, useState } from 'react';

import axios from 'axios';

const ExamResultsDeclaration = ({ exams }) => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleDeclare = async (examResultId) => {
    setLoading(true);
    setMessage(null);
    try {
      const response = await axios.post(`http://localhost:5000/api/exams/result/${examResultId}`);
      setMessage({ type: 'success', text: response.data.message });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to declare result' });
    } finally {
      setLoading(false);
    }
  };
  const [data, setData] = useState([]);
  const handlefetch = async () => {
    const res = await axios.get('http://localhost:5000/api/exams/examination')
    setData(res.data.message);
    console.log(res)
  }
  useEffect(() => {
    handlefetch();
  }, [])
  return (
    <div className="container my-4">
      {/* Main Page Heading */}
<h3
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
  Exam Result Declaration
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
</h3>

      {message && (
        <div className={`alert alert-${message.type === 'success' ? 'success' : 'danger'}`}>
          {message.text}
        </div>
      )}
      <div className="table-responsive ">
        <table className="table table-striped table-bordered align-middle">
          <thead className="table-primary ">
            <tr>
              <th>S.No</th>
              <th>Exam Name</th>
              <th>Exam Date</th>
              <th style={{ minWidth: '120px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {
              data.map((examResult, idx) => (
                <tr key={examResult._id}>
                  <td>{idx + 1}</td>
                  <td>{examResult.examId?.title || 'N/A'}</td>
                  <td>{examResult.examId?.date ? new Date(examResult.examId.date).toLocaleDateString() : 'N/A'}</td>
                  <td>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => handleDeclare(examResult._id)}
                      disabled={loading}
                    >
                      {loading ? 'Declaring...' : 'Declare'}
                    </button>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
};



export default ExamResultsDeclaration;