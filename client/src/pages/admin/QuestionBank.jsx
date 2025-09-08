import React, { useEffect, useState } from "react";
import axios from "axios";

const QuestionBank = () => {
  const [formData, setFormdata] = useState({
    question: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    correctAnswer: "",
    subject:"",
  });

  const [data, setData] = useState([]);
  const [editform, setEditForm] = useState(false);
  const [id, setId] = useState("");

const [subjects,setSubjects]=useState([]);
const [Questions,setQuestions]=useState([]);

  const handleChange = (e) => {
    setFormdata({ ...formData, [e.target.name]: e.target.value });
  };

  const handlefetch = async () => {
    const res = await axios.get("http://localhost:5000/api/question");
    setData(res.data.data);

    const res1 =await axios.get("http://localhost:5000/api/subject");
    setSubjects(res1.data.data)
  };

  useEffect(() => {
    handlefetch();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editform) {
        
        await axios.put(`http://localhost:5000/api/question/${id}`, formData);
        alert("Question updated successfully");
      } else {
    
        await axios.post("http://localhost:5000/api/question", formData);
        alert("Question added successfully");
      }
      setFormdata({
        question: "",
        optionA: "",
        optionB: "",
        optionC: "",
        optionD: "",
        correctAnswer: "",
        subject:"",
      });
      setEditForm(false);
      setId("");
      handlefetch();
    } catch (err) {
      alert("Try Again Later");
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:5000/api/question/${id}`);
      if (res) {
        alert("Deleted Successfully");
        handlefetch();
      }
    } catch (err) {
      alert("Try Again Later");
    }
  };

  const handleEdit = (q) => {
    setFormdata({
      question: q.question,
      optionA: q.optionA,
      optionB: q.optionB,
      optionC: q.optionC,
      optionD: q.optionD,
      correctAnswer: q.correctAnswer,
    });
    setId(q._id);
    setEditForm(true);
  };

  return (
    <div className="container-fluid">
  {/* Form Section */}
  <div className="row justify-content-center mt-4">
    <div className="col-lg-12">
      <div className="card shadow-lg border-0 rounded-4">
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <h4 className="fw-bold text-center text-black mb-4">Add Question Here</h4>

            <div className="mb-3">
              <textarea
                name="question"
                className="form-control rounded-3"
                placeholder="Enter Question Here"
                value={formData.question}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <div className="row">
              <div className="col-sm-6 mb-3">
                <input
                  type="text"
                  name="optionA"
                  placeholder="a.) Option 1"
                  className="form-control rounded-3"
                  value={formData.optionA}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-sm-6 mb-3">
                <input
                  type="text"
                  name="optionB"
                  placeholder="b.) Option 2"
                  className="form-control rounded-3"
                  value={formData.optionB}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="row">
              <div className="col-sm-6 mb-3">
                <input
                  type="text"
                  name="optionC"
                  placeholder="c.) Option 3"
                  className="form-control rounded-3"
                  value={formData.optionC}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-sm-6 mb-3">
                <input
                  type="text"
                  name="optionD"
                  placeholder="d.) Option 4"
                  className="form-control rounded-3"
                  value={formData.optionD}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="row">
              <div className="col-sm-6 mb-3">
                <textarea
                  name="correctAnswer"
                  className="form-control rounded-3"
                  placeholder="Correct Option"
                  value={formData.correctAnswer}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <div className="col-sm-6 mb-3">
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="form-select rounded-3"
                  required
                >
                  <option value="">Select subject</option>
                  {subjects.map((sub) => (
                    <option key={sub._id} value={sub._id}>
                      {sub.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="form-control text-light fw-semibold"
              style={{
                background: "linear-gradient(to right, #6a11cb, #2575fc)",
                border: "none",
                borderRadius: "10px",
              }}
            >
              Add Question
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>

  {/* Table Section */}
  <div className="card shadow-lg border-0 rounded-4 mx-auto mt-4" style={{ maxWidth: "1250px" }}>
    <div className="card-body">
      <h3 className="fw-bold text-center text-dark">Question List</h3>
      <div className="table-responsive mt-3">
        <table className="table table-bordered text-center align-middle">
          <thead className="table-primary">
            <tr>
              <th>S.No.</th>
              <th>Question</th>
              <th>Subject</th>
              <th>Option 1</th>
              <th>Option 2</th>
              <th>Option 3</th>
              <th>Option 4</th>
              <th>Correct Option</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((q, index) => (
              <tr key={q._id}>
                <td>{index + 1}</td>
                <td>{q.question}</td>
                <td>{q.subject?.name}</td>
                <td>{q.optionA}</td>
                <td>{q.optionB}</td>
                <td>{q.optionC}</td>
                <td>{q.optionD}</td>
                <td>{q.correctAnswer}</td>
                <td>
                  <button
                    className="btn btn-sm btn-warning me-2"
                    onClick={() => handleEdit(q)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-success"
                    onClick={() => handleDelete(q._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
</div>

  );
};

export default QuestionBank;
