import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";

const StudentDashboard = () => {

  // BUG FIX 1: const [state, setStats] → const [stats, setStats] (variable name inconsistent tha)
  const [stats, setStats] = useState({
    total_book: 0,
    total_issued: 0,
    not_returned: 0,
  });

  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // ✅ SAFE LOCALSTORAGE PARSE
  const studentUser = JSON.parse(localStorage.getItem("studentUser"));

  // ================= FETCH DASHBOARD DATA =================
  useEffect(() => {

    const fetchData = async () => {
      try {

        if (!studentUser?.id) {
          toast.error("User not found. Please login again.");
          navigate("/user/login");
          return;
        }

        setLoading(true);

        const res = await axios.get(
          `http://127.0.0.1:8000/api/user/dashboard/?student_id=${studentUser.id}`
        );

        if (res.data.success) {
          // BUG FIX 1 (cont): setStats → setStats (already correct), state → stats in render
          setStats(res.data.stats);
        }

      } catch (err) {
        toast.error("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();

  }, []); // BUG FIX 2: studentUser?.id dependency hata diya — har render pe naya object banta tha, infinite loop ka risk

  return (
    <div className="py-5" style={{ background: "#f4f6ff", minHeight: "100vh" }}>
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
          <div>
            <h3 className="mb-1 d-flex align-items-center gap-2">
              <span
                className="d-inline-flex align-items-center justify-content-center rounded-circle border-3"
                style={{ width: "36px", height: "36px", background: "#e0e7ff" }}
              >
                <i className="fa-solid fa-user-graduate text-primary"></i>
              </span>
              <span>My Library Dashboard</span>
            </h3>
          </div>
          {/* 👤 WELCOME NAME FIX */}
          <p className="mt-3 fw-bold">
            Welcome {studentUser?.name || studentUser?.first_name || "Student"}
          </p>
        </div>

        {/* LOADING */}
        {loading && (
          // BUG FIX 3: <p> tag spinner ke andar tha — invalid HTML, bahar nikala
          <div className="text-center my-5">
            <div className="spinner-border text-primary" role="status"></div>
            <p className="text-muted mt-3">Loading...</p>
          </div>
        )}

        {/* CARDS */}
        {!loading && (
          <div className="row g-4 mb-4">

            {/* TOTAL BOOK */}
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body d-flex flex-column">

                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div>
                      <h6 className="text-uppercase text-muted mb-1 small">Total Book</h6>
                      {/* BUG FIX 1 (cont): state.total_book → stats.total_book */}
                      <h3 className="mb-0">{stats.total_book}</h3>
                    </div>
                    <div>
                      <i className="fa-solid fa-layer-group fa-2x text-primary"></i>
                    </div>
                  </div>
                  <p className="text-muted mb-0 small">
                    All Books currently available in the library catalogue.
                  </p>

                  <div className="mt-3">
                    <Link
                      to="/user/book"
                      className="text-decoration-none d-inline-flex align-items-center gap-2 fw-semibold text-primary"
                    >
                      View Books
                      <i className="fa-solid fa-arrow-right"></i>
                    </Link>
                  </div>

                </div>
              </div>
            </div>

            {/* PENDING RETURN */}
            <div className="col-md-4">
              <div
                className="card border-0 shadow-sm h-100"
                style={{
                  background: "linear-gradient(135deg, #973167, #ea580c)",
                  color: "white",
                }}
              >
                <div className="card-body d-flex flex-column">

                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div>
                      <h6 className="text-uppercase mb-1 small">Pending Returns</h6>
                      {/* BUG FIX 1 (cont): state.not_returned → stats.not_returned */}
                      <h3 className="mb-0">{stats.not_returned}</h3>
                    </div>
                    <i className="fa-solid fa-book fa-2x text-white"></i>
                  </div>

                  <p className="text-white-50 mb-0 small">
                    Books that are due but not returned yet. Please return on time to avoid late fines.
                  </p>

                </div>
              </div>
            </div>

            {/* TOTAL ISSUED */}
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body d-flex flex-column">

                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div>
                      <h6 className="text-uppercase mb-1 small">Total Issued</h6>
                      {/* BUG FIX 1 (cont): state.total_issued → stats.total_issued */}
                      <h3 className="mb-0">{stats.total_issued}</h3>
                    </div>
                    <i className="fa-solid fa-layer-group fa-2x text-primary"></i>
                  </div>

                  <p className="text-muted mb-0 small">
                    Total books issued to you.
                  </p>

                  <div className="mt-3">
                    <Link
                      to="/student/my-issued-books"
                      className="text-decoration-none d-inline-flex align-items-center gap-2 fw-semibold text-primary"
                    >
                      View History
                      <i className="fa-solid fa-arrow-right"></i>
                    </Link>
                  </div>

                </div>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default StudentDashboard;