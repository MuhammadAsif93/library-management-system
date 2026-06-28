import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";

const IssuedBookDetail = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [detail, setDetail]       = useState(null);
  const [loading, setLoading]     = useState(true);

  const [fine, setFine]           = useState("");
  const [returning, setReturning] = useState(false);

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
  // FETCH DETAIL
  // ======================================
  useEffect(() => {
    fetchDetail();
  }, []);

  const fetchDetail = async () => {
    try {

      setLoading(true);

      const response = await axios.get(
        `http://127.0.0.1:8000/api/issued-books/${id}/`
      );

      if (response.data.success) {
        const data = response.data.issued_book;
        setDetail(data);
        setFine(data.fine || 0);
      }

    } catch (error) {
      console.error(error);
      toast.error("Failed to load details");
    } finally {
      setLoading(false);
    }
  };

  // ======================================
  // RETURN BOOK
  // ======================================
  const handleReturn = async () => {

    if (!window.confirm("Are you sure you want to mark this book as returned?")) {
      return;
    }

    try {

      setReturning(true);

      const response = await axios.post(
        `http://127.0.0.1:8000/api/issued-books/${id}/return/`,
        { fine: fine }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        fetchDetail(); // refresh
      }

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setReturning(false);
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

  if (!detail) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "100vh", background: "#f4f5fa" }}
      >
        <p className="text-muted">Record not found.</p>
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
          <div className="col-md-10 mx-auto">

            {/* HEADER */}
            <div className="d-flex justify-content-between align-items-center mb-4">

              <div>
                <h4 className="fw-bold mb-1">
                  <i className="fa-solid fa-file-lines text-primary me-2"></i>
                  Issued Book Details
                </h4>
                <p className="text-muted small mb-0">
                  View student and book details, and mark this book as returned.
                </p>
              </div>

              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={() => navigate("/admin/issued-books")}
              >
                <i className="fa-solid fa-arrow-left me-1"></i>
                Back to List
              </button>

            </div>

            <div className="row g-4">

              {/* LEFT — STUDENT DETAILS */}
              <div className="col-lg-5">

                <div
                  className="card border-0 shadow-sm h-100"
                  style={{ borderRadius: "14px" }}
                >
                  <div className="card-body p-4">

                    <h6 className="fw-bold mb-3">
                      <i className="fa-solid fa-user text-primary me-2"></i>
                      Student Details
                    </h6>

                    <hr className="mb-3" />

                    <p className="mb-2 small">
                      <span className="fw-semibold">Student ID : </span>
                      {detail.student_id}
                    </p>

                    <p className="mb-2 small">
                      <span className="fw-semibold">Student Name : </span>
                      {detail.student_name}
                    </p>

                    <p className="mb-0 small">
                      <span className="fw-semibold">Fine : </span>
                      ₹ {detail.fine}
                    </p>

                  </div>
                </div>

              </div>

              {/* RIGHT — BOOK DETAILS + RETURN */}
              <div className="col-lg-7">

                {/* BOOK DETAILS CARD */}
                <div
                  className="card border-0 shadow-sm mb-4"
                  style={{ borderRadius: "14px" }}
                >
                  <div className="card-body p-4">

                    <h6 className="fw-bold mb-3">
                      <i className="fa-solid fa-book text-primary me-2"></i>
                      Book Details
                    </h6>

                    <hr className="mb-3" />

                    <div className="d-flex gap-3">

                      {/* COVER IMAGE */}
                      <img
                        src={
                          detail.cover_image ||
                          "https://via.placeholder.com/80x105"
                        }
                        alt=""
                        style={{
                          width:        "80px",
                          height:       "105px",
                          objectFit:    "cover",
                          borderRadius: "8px",
                          flexShrink:   0
                        }}
                      />

                      {/* INFO */}
                      <div>

                        <p className="mb-2 small">
                          <span className="fw-semibold">Book Name : </span>
                          {detail.book_title}
                        </p>

                        <p className="mb-2 small">
                          <span className="fw-semibold">ISBN : </span>
                          {detail.book_isbn}
                        </p>

                        <p className="mb-2 small">
                          <span className="fw-semibold">Issued Date : </span>
                          {formatDate(detail.issued_at)}
                        </p>

                        <p className="mb-0 small">
                          <span className="fw-semibold">Returned Date : </span>
                          {
                            detail.is_returned
                              ? formatDate(detail.updated_at)
                              : "Not Returned Yet"
                          }
                        </p>

                      </div>

                    </div>

                  </div>
                </div>

                {/* RETURN / FINE CARD */}
                <div
                  className="card border-0 shadow-sm"
                  style={{ borderRadius: "14px" }}
                >
                  <div className="card-body p-4">

                    <h6 className="fw-bold mb-3">
                      <i className="fa-solid fa-rotate-left text-primary me-2"></i>
                      Return / Fine
                    </h6>

                    <hr className="mb-3" />

                    {
                      detail.is_returned ? (

                        /* ALREADY RETURNED */
                        <p className="text-success fw-semibold small mb-0">
                          <i className="fa-solid fa-circle-check me-1"></i>
                          This book has already been returned. Fine: {detail.fine}
                        </p>

                      ) : (

                        /* RETURN FORM */
                        <div>

                          <div className="mb-3">
                            <label className="form-label fw-semibold small">
                              Fine Amount (₹)
                            </label>
                            <input
                              type="number"
                              className="form-control"
                              placeholder="0"
                              min="0"
                              value={fine}
                              onChange={(e) => setFine(e.target.value)}
                            />
                            <small className="text-muted">
                              Enter 0 if no fine applicable.
                            </small>
                          </div>

                          <button
                            className="btn btn-primary"
                            onClick={handleReturn}
                            disabled={returning}
                          >
                            <i className="fa-solid fa-rotate-left me-2"></i>
                            {returning ? "Processing..." : "Mark as Returned"}
                          </button>

                        </div>

                      )
                    }

                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );

};

export default IssuedBookDetail;