import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const MyIssuedBooks = () => {

  const [issuedBooks,    setIssuedBooks]    = useState([]);
  const [totalIssued,    setTotalIssued]    = useState(0);
  const [notReturnedYet, setNotReturnedYet] = useState(0);
  const [totalFine,      setTotalFine]      = useState(0);
  const [loading,        setLoading]        = useState(true);

  const navigate = useNavigate();

  // Student localStorage se lo
  const studentUser = JSON.parse(localStorage.getItem("studentUser") || "{}");
  const student_id  = studentUser?.student_id;

  // ======================================
  // CHECK LOGIN
  // ======================================
  useEffect(() => {
  if (student_id) {
    fetchMyIssuedBooks();
  }
}, [student_id]);

  // ======================================
  // FETCH MY ISSUED BOOKS
  // ======================================
  useEffect(() => {
  if (student_id) {
    fetchMyIssuedBooks();
  }
}, [student_id]);

  const fetchMyIssuedBooks = async () => {
    try {

      setLoading(true);

      const response = await axios.get(
        `http://127.0.0.1:8000/api/students/${student_id}/my-issued-books/`
      );

      if (response.data.success) {
        setIssuedBooks(response.data.issued_books);
        setTotalIssued(response.data.total_issued);
        setNotReturnedYet(response.data.not_returned_yet);
        setTotalFine(response.data.total_fine);
      }

    } catch (error) {
      console.error(error);
      toast.error("Failed to load issued books");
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
      day:    "numeric",
      month:  "short",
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
            <div className="mb-4">
              <h4 className="fw-bold mb-1">
                <i className="fa-solid fa-book-bookmark text-primary me-2"></i>
                My Issued Books
              </h4>
              <p className="text-muted small mb-0">
                Track all books you have issued from the library along with
                return status and fines.
              </p>
            </div>

            {/* STATS ROW */}
            <div className="row g-3 mb-4">

              {/* TOTAL ISSUED */}
              <div className="col-md-4">
                <div
                  className="card border-0 shadow-sm"
                  style={{ borderRadius: "14px" }}
                >
                  <div className="card-body p-4 d-flex justify-content-between align-items-center">

                    <div>
                      <small
                        className="text-muted fw-semibold text-uppercase"
                        style={{ fontSize: "11px", letterSpacing: "0.5px" }}
                      >
                        Total Issued
                      </small>
                      <h3 className="fw-bold mb-0 mt-1">
                        {totalIssued}
                      </h3>
                    </div>

                    <div
                      className="rounded-circle d-flex justify-content-center align-items-center"
                      style={{
                        width:      "48px",
                        height:     "48px",
                        background: "#dbeafe"
                      }}
                    >
                      <i
                        className="fa-solid fa-book-open"
                        style={{ color: "#2563eb" }}
                      ></i>
                    </div>

                  </div>
                </div>
              </div>

              {/* NOT RETURNED YET */}
              <div className="col-md-4">
                <div
                  className="card border-0 shadow-sm"
                  style={{ borderRadius: "14px" }}
                >
                  <div className="card-body p-4 d-flex justify-content-between align-items-center">

                    <div>
                      <small
                        className="text-muted fw-semibold text-uppercase"
                        style={{ fontSize: "11px", letterSpacing: "0.5px" }}
                      >
                        Not Returned Yet
                      </small>
                      <h3 className="fw-bold mb-0 mt-1">
                        {notReturnedYet}
                      </h3>
                    </div>

                    <div
                      className="rounded-circle d-flex justify-content-center align-items-center"
                      style={{
                        width:      "48px",
                        height:     "48px",
                        background: "#fef9c3"
                      }}
                    >
                      <i
                        className="fa-solid fa-rotate-left"
                        style={{ color: "#ca8a04" }}
                      ></i>
                    </div>

                  </div>
                </div>
              </div>

              {/* TOTAL FINE */}
              <div className="col-md-4">
                <div
                  className="card border-0 shadow-sm"
                  style={{ borderRadius: "14px" }}
                >
                  <div className="card-body p-4 d-flex justify-content-between align-items-center">

                    <div>
                      <small
                        className="text-muted fw-semibold text-uppercase"
                        style={{ fontSize: "11px", letterSpacing: "0.5px" }}
                      >
                        Total Fine (₹)
                      </small>
                      <h3 className="fw-bold mb-0 mt-1">
                        ₹ {totalFine}
                      </h3>
                    </div>

                    <div
                      className="rounded-circle d-flex justify-content-center align-items-center"
                      style={{
                        width:      "48px",
                        height:     "48px",
                        background: "#fee2e2"
                      }}
                    >
                      <i
                        className="fa-solid fa-indian-rupee-sign"
                        style={{ color: "#dc2626" }}
                      ></i>
                    </div>

                  </div>
                </div>
              </div>

            </div>

            {/* TABLE CARD */}
            <div
              className="card border-0 shadow-sm"
              style={{ borderRadius: "14px" }}
            >
              <div className="card-body p-0">

                {
                  issuedBooks.length === 0 ? (

                    <div className="text-center py-5">
                      <i className="fa-solid fa-book fa-2x text-muted mb-2"></i>
                      <p className="text-muted">
                        No books issued yet.
                      </p>
                    </div>

                  ) : (

                    <div className="table-responsive">
                      <table className="table table-hover align-middle mb-0">

                        <thead style={{ background: "#f8f9fc" }}>
                          <tr>
                            <th className="ps-4 py-3 text-muted fw-semibold small">#</th>
                            <th className="py-3 text-muted fw-semibold small">Book Name</th>
                            <th className="py-3 text-muted fw-semibold small">ISBN</th>
                            <th className="py-3 text-muted fw-semibold small">Issued Date</th>
                            <th className="py-3 text-muted fw-semibold small">Return Date</th>
                            <th className="py-3 text-muted fw-semibold small">Fine (₹)</th>
                            <th className="py-3 text-muted fw-semibold small">Status</th>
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

                                {/* BOOK NAME */}
                                <td className="fw-semibold small">
                                  {item.book_title}
                                </td>

                                {/* ISBN */}
                                <td className="text-muted small">
                                  {item.book_isbn}
                                </td>

                                {/* ISSUED DATE */}
                                <td className="text-muted small">
                                  {formatDate(item.issued_at)}
                                </td>

                                {/* RETURN DATE */}
                                <td className="small">
                                  {
                                    item.is_returned && item.returned_at
                                      ? (
                                        <span className="text-success fw-semibold">
                                          {formatDate(item.returned_at)}
                                        </span>
                                      ) : (
                                        <span className="text-danger fw-semibold">
                                          Not returned yet
                                        </span>
                                      )
                                  }
                                </td>

                                {/* FINE */}
                                <td className="small">
                                  ₹ {item.fine || 0}
                                </td>

                                {/* STATUS */}
                                <td className="small">
                                  {
                                    item.is_returned ? (
                                      <span
                                        className="badge px-2 py-1"
                                        style={{
                                          background: "#dcfce7",
                                          color:      "#16a34a",
                                          borderRadius: "6px"
                                        }}
                                      >
                                        <i className="fa-solid fa-circle-check me-1"></i>
                                        Returned
                                      </span>
                                    ) : (
                                      <span
                                        className="badge px-2 py-1"
                                        style={{
                                          background: "#fef9c3",
                                          color:      "#ca8a04",
                                          borderRadius: "6px"
                                        }}
                                      >
                                        <i className="fa-solid fa-clock me-1"></i>
                                        Pending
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

export default MyIssuedBooks;