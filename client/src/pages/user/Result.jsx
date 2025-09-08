import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Result = () => {
    const [data, setData] = useState([])
    const userId = localStorage.getItem('userId')
    const handlefetch = async () => {
        const res = await axios.get(`http://localhost:5000/api/exams/examinee-result/${userId}`);
        console.log(res)
        setData(Array.isArray(res.data.message) ? res.data.message : [res.data.message]);

    }
    useEffect(() => {
        handlefetch()
    }, [])
    return (
        <div>
            <table className="table table-bordered table-hover text-center mt-3" 
            style={{ width: "95%", maxWidth: "1300px", borderRadius: "12px" }}>
                <thead  className="table-primary" 
                 style={{
      fontSize: "16px",
      fontWeight: "700",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
    }}>
                    <tr>
                        <td>S.N</td>
                        <td>Exam name</td>
                        <td>Your Name</td>
                        <td>Total Marks</td>
                        <td>Score</td>
                        <td>Passing Marks</td>
                        <td>Status</td>
                        <td>Date</td>
                    </tr>
                </thead>
                <tbody>

                    {data.map((item, i) => (
                        <tr key={item._id}>
                            <td>{i + 1}</td>
                            <td>{item.examId?.title}</td>
                            <td>{item.examineeId?.name || item.examineeId}</td>

                            <td>{item.totalMarks}</td>
                            <td>{item.score}</td>
                            <td>{item.passingMarks}</td>
                            <td>{item.status}</td>
                            <td>{new Date(item.createdAt).toLocaleString()}</td>
                        </tr>
                    ))}


                </tbody>
            </table>
        </div>
    )
}

export default Result