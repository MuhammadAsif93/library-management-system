import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";

const StudentIssuedHistory = () => {

  const { student_id } = useParams();
  const navigate       = useNavigate();

  const [student,     setStudent]     = useState(null);
  const [issuedBooks, setIssuedBooks] = useState([]);
  const [loading,     setLoading]     = useState(true);

  const adminUser = localStorage.getItem("adminuser");

  // ======================================
  // CHECK LOGIN
  // ======================================
  useEffect(() => {
    if (!adminUser) {
      navigate("/admin/login");
    }
  }, []);

  // ======================================
  // FETCH HISTORY
  // ======================================
  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {

      setLoading(true);

      const response = await axios.get(
        `http://127.0.0.1:8000/api/students/${student_id}/history/`
      );

      if (response.data.success) {
        setStudent(response.data.student);
        setIssuedBooks(response.data.issued_books);
      }

    } catch (error) {
      console.error(error);
      toast.error("Failed to load history");
    } finally {
      setLoading(false);
    }
  };

  // ======================================
  // FORMAT DATE
  // ======================================
  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    const d = new Date(dateStr);
    return d.toLocaleString("en-US", {
      month:  "numeric",
      day:    "numeric",
      year:   "numeric",
      hour:   "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  // ======================================
  // LOADING
  // ======================================
  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "100vh", background: "#f4f5fa" }}
      >
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );
  }

  return (
    <div
      className="py-5"
      style={{ background: "#f4f5fa", minHeight: "100vh" }}
    >
      <div className="container">
        <div className="row">
          <div className="col-md-11 mx-auto">

            {/* HEADER */}
            <div className="d-flex justify-content-between align-items-center mb-4">

              <div>
                <h4 className="fw-bold mb-1">
                  <i className="fa-solid fa-clock-rotate-left text-primary me-2"></i>
                  #{student?.student_id} Book Issued History
                </h4>
                <p className="text-muted small mb-0">
                  {student?.full_name}
                  {" • "}
                  {student?.email}
                  {" • "}
                  {String(student?.mobile).slice(0, 4)}{"******"}
                </p>
              </div>

              <div className="d-flex gap-2">

                <button
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => navigate("/admin/students")}
                >
                  <i className="fa-solid fa-arrow-left me-1"></i>
                  Back to Students
                </button>

                <button
                  className="btn btn-outline-primary btn-sm"
                  onClick={() => navigate("/admin/manage_issued_books")}
                >
                  <i className="fa-solid fa-list me-1"></i>
                  Issued Books
                </button>

              </div>

            </div>

            {/* TABLE CARD */}
            <div
              className="card border-0 shadow-sm"
              style={{ borderRadius: "14px" }}
            >

              {/* CARD HEADER */}
              <div
                className="card-header border-0 px-4 pt-4 pb-3"
                style={{ background: "transparent" }}
              >
                <h6 className="fw-bold mb-0">
                  {student?.student_id} Details
                </h6>
              </div>

              <div className="card-body p-0">

                {
                  issuedBooks.length === 0 ? (

                    <div className="text-center py-5">
                      <i className="fa-solid fa-book fa-2x text-muted mb-2"></i>
                      <p className="text-muted">No issued books found for this student.</p>
                    </div>

                  ) : (

                    <div className="table-responsive">
                      <table className="table table-hover align-middle mb-0">

                        <thead style={{ background: "#f8f9fc" }}>
                          <tr>
                            <th className="ps-4 py-3 text-muted fw-semibold small">#</th>
                            <th className="py-3 text-muted fw-semibold small">Student ID</th>
                            <th className="py-3 text-muted fw-semibold small">Student Name</th>
                            <th className="py-3 text-muted fw-semibold small">Issued Book</th>
                            <th className="py-3 text-muted fw-semibold small">Issued Date</th>
                            <th className="py-3 text-muted fw-semibold small">Returned Date</th>
                            <th className="py-3 text-muted fw-semibold small">Fine (if any)</th>
                          </tr>
                        </thead>

                        <tbody>
                          {
                            issuedBooks.map((item, index) => (
                              <tr key={item.id}>

                                {/* # */}
                                <td className="ps-4 text-muted small">
                                  {index + 1}
                                </td>

                                {/* STUDENT ID */}
                                <td className="small fw-semibold">
                                  {student?.student_id}
                                </td>

                                {/* STUDENT NAME */}
                                <td className="small">
                                  {student?.full_name}
                                </td>

                                {/* BOOK TITLE */}
                                <td className="small fw-semibold">
                                  {item.book_title}
                                </td>

                                {/* ISSUED DATE */}
                                <td className="text-muted small">
                                  {formatDate(item.issued_at)}
                                </td>

                                {/* RETURNED DATE */}
                                <td className="small">
                                  {
                                    item.is_returned && item.returned_at
                                      ? formatDate(item.returned_at)
                                      : (
                                        <span className="text-danger fw-semibold">
                                          Not returned yet
                                        </span>
                                      )
                                  }
                                </td>

                                {/* FINE */}
                                <td className="small">
                                  {
                                    item.is_returned
                                      ? (
                                        item.fine > 0
                                          ? (
                                            <span className="fw-semibold text-danger">
                                              {item.fine}
                                            </span>
                                          ) : (
                                            <span className="text-muted">—</span>
                                          )
                                      ) : (
                                        <span className="text-muted">
                                          Not returned yet
                                        </span>
                                      )
                                  }
                                </td>

                              </tr>
                            ))
                          }
                        </tbody>

                      </table>
                    </div>

                  )
                }

              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );

};

export default StudentIssuedHistory;