import React from "react";

const UserHome = () => {
  return (
    <div className="container my-3">
      {/* Page Heading */}
      <div className="text-center mb-4">
        <h1 className="fw-bold display-5 text-dark d-flex align-items-center justify-content-center gap-2">
          <i className="fa-solid fa-house-chimney text-primary"></i>
          User Homepage
        </h1>
        <div
          style={{
            width: "150px",
            height: "6px",
            margin: "8px auto 0",
            borderRadius: "10px",
            background: "linear-gradient(135deg, #4facfe, #1a1c81ff)",
          }}
        ></div>
        <p className="text-muted mt-2 fs-5">
          Welcome back! Here’s an overview of your exams and performance.
        </p>
      </div>

      {/* Cards Section */}
      <div className="row g-4 mb-5">
        {/* Total Exams Card */}
        <div className="col-md-6">
          <div
            className="card shadow-lg border-0 h-100 text-center text-white transition"
            style={{
              minHeight: "170px",
              borderRadius: "20px",
              background: "linear-gradient(135deg, #4facfe, #00f2fe)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-5px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            <div className="card-body d-flex flex-column justify-content-center align-items-center">
              <h4 className="fw-bold mb-3 fs-3">
                Total Exams <i className="fa-solid fa-file-lines ms-2 fs-2"></i>
              </h4>
              <h2 className="fw-bold display-6">5</h2>
            </div>
          </div>
        </div>

        {/* Performance Overview Card */}
        <div className="col-md-6">
          <div
            className="card shadow-lg border-0 h-100 text-center text-white transition"
            style={{
              minHeight: "170px",
              borderRadius: "20px",
              background: "linear-gradient(135deg, #661169, #b686c0)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-5px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            <div className="card-body d-flex flex-column justify-content-center">
              <h4 className="fw-bold mb-4 fs-3">Performance Overview</h4>
              <div className="d-flex justify-content-around">
                <div>
                  <h5 className="fw-bold text-light mb-1 fs-5">
                    Passed <i className="fa-solid fa-circle-check"></i>
                  </h5>
                  <h2 className="fw-bold">3</h2>
                </div>
                <div>
                  <h5 className="fw-bold text-light mb-1 fs-5">
                    Failed <i className="fa-solid fa-circle-xmark"></i>
                  </h5>
                  <h2 className="fw-bold">2</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Details Table */}
      <div
        className="card shadow-lg mx-auto border-0"
        style={{
          width: "95%",
          maxWidth: "1300px",
          borderRadius: "20px",
        }}
      >
        <div className="card-body px-4 py-4">
          <div className="mb-4 d-flex align-items-center justify-content-between">
            <div>
              <h3 className="fw-bold text-dark mb-1">Exam Details</h3>
              <p className="text-muted mb-0">
                Here’s a summary of your exam performances
              </p>
            </div>
       
          </div>

          <div className="table-responsive">
            <table className="table table-striped table-hover text-center align-middle rounded-3 overflow-hidden">
              <thead
                style={{
                  background: "linear-gradient(135deg, #4facfe, #1a1c81ff)",
                  color: "white",
                  fontSize: "16px",
                }}
              >
                <tr>
                  <th>S.No.</th>
                  <th>Exam</th>
                  <th>Marks</th>
                  <th>Total Marks</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td className="fw-bold">CUET</td>
                  <td>100</td>
                  <td>200</td>
                  <td>
                    <span className="badge bg-success px-3 py-2 fs-6">
                      Passed
                    </span>
                  </td>
                </tr>
                <tr>
                  <td>2</td>
                  <td className="fw-bold">NEET</td>
                  <td>78</td>
                  <td>100</td>
                  <td>
                    <span className="badge bg-success px-3 py-2 fs-6">
                      Passed
                    </span>
                  </td>
                </tr>
                <tr>
                  <td>3</td>
                  <td className="fw-bold">JEE</td>
                  <td>45</td>
                  <td>100</td>
                  <td>
                    <span className="badge bg-danger px-3 py-2 fs-6">
                      Failed
                    </span>
                  </td>
                </tr>
                <tr>
                  <td>4</td>
                  <td className="fw-bold">CAT</td>
                  <td>80</td>
                  <td>150</td>
                  <td>
                    <span className="badge bg-success px-3 py-2 fs-6">
                      Passed
                    </span>
                  </td>
                </tr>
                <tr>
                  <td>5</td>
                  <td className="fw-bold">GATE</td>
                  <td>50</td>
                  <td>100</td>
                  <td>
                    <span className="badge bg-danger px-3 py-2 fs-6">
                      Failed
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserHome;
