import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AdminDashboard = () => {

  const [stats,   setStats]   = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate  = useNavigate();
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
  // FETCH STATS
  // ======================================
  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {

      setLoading(true);

      const response = await axios.get(
        "http://127.0.0.1:8000/api/dashboard/stats/"
      );

      if (response.data.success) {
        setStats(response.data.stats);
      }

    } catch (error) {
      console.error(error);
      toast.error("Failed to load dashboard");
    } finally {
      setLoading(false);
    }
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
                  <i className="fa-solid fa-gauge text-primary me-2"></i>
                  Admin Dashboard
                </h4>
                <p className="text-muted small mb-0">
                  Quick overview of students, books and issued records.
                </p>
              </div>

              <span className="badge bg-primary-subtle text-primary px-3 py-2">
                <i className="fa-solid fa-shield-halved me-1"></i>
                Admin Panel
              </span>

            </div>

            {/* ROW 1 — STUDENTS, BOOKS, ISSUED */}
            <div className="row g-3 mb-3">

              {/* TOTAL STUDENTS */}
              <div className="col-md-4">
                <div
                  className="card border-0 shadow-sm h-100"
                  style={{ borderRadius: "14px", cursor: "pointer" }}
                  onClick={() => navigate("/admin/students")}
                >
                  <div className="card-body p-4">

                    <div className="d-flex align-items-center mb-3">
                      <div
                        className="rounded-circle d-flex justify-content-center align-items-center me-3"
                        style={{
                          width:      "48px",
                          height:     "48px",
                          background: "#ede9fe"
                        }}
                      >
                        <i className="fa-solid fa-users" style={{ color: "#7c3aed" }}></i>
                      </div>
                      <small className="text-muted fw-semibold text-uppercase" style={{ fontSize: "11px", letterSpacing: "0.5px" }}>
                        Total Students
                      </small>
                    </div>

                    <h2 className="fw-bold mb-2">
                      {stats?.students?.total}
                    </h2>

                    <div className="d-flex gap-3">
                      <small className="text-success fw-semibold">
                        Active: {stats?.students?.active}
                      </small>
                      <small className="text-muted">•</small>
                      <small className="text-danger fw-semibold">
                        Blocked: {stats?.students?.blocked}
                      </small>
                    </div>

                  </div>
                </div>
              </div>

              {/* TOTAL BOOKS */}
              <div className="col-md-4">
                <div
                  className="card border-0 shadow-sm h-100"
                  style={{ borderRadius: "14px", cursor: "pointer" }}
                  onClick={() => navigate("/admin/books")}
                >
                  <div className="card-body p-4">

                    <div className="d-flex align-items-center mb-3">
                      <div
                        className="rounded-circle d-flex justify-content-center align-items-center me-3"
                        style={{
                          width:      "48px",
                          height:     "48px",
                          background: "#dcfce7"
                        }}
                      >
                        <i className="fa-solid fa-book-open" style={{ color: "#16a34a" }}></i>
                      </div>
                      <small className="text-muted fw-semibold text-uppercase" style={{ fontSize: "11px", letterSpacing: "0.5px" }}>
                        Total Books
                      </small>
                    </div>

                    <h2 className="fw-bold mb-2">
                      {stats?.books?.total}
                    </h2>

                    <div className="d-flex gap-3">
                      <small className="text-success fw-semibold">
                        Available: {stats?.books?.available}
                      </small>
                      <small className="text-muted">•</small>
                      <small className="text-danger fw-semibold">
                        Out of stock: {stats?.books?.out_of_stock}
                      </small>
                    </div>

                  </div>
                </div>
              </div>

              {/* ISSUED RECORDS */}
              <div className="col-md-4">
                <div
                  className="card border-0 shadow-sm h-100"
                  style={{ borderRadius: "14px", cursor: "pointer" }}
                  onClick={() => navigate("/admin/manage_issued_books")}
                >
                  <div className="card-body p-4">

                    <div className="d-flex align-items-center mb-3">
                      <div
                        className="rounded-circle d-flex justify-content-center align-items-center me-3"
                        style={{
                          width:      "48px",
                          height:     "48px",
                          background: "#fef9c3"
                        }}
                      >
                        <i className="fa-solid fa-arrow-right-arrow-left" style={{ color: "#ca8a04" }}></i>
                      </div>
                      <small className="text-muted fw-semibold text-uppercase" style={{ fontSize: "11px", letterSpacing: "0.5px" }}>
                        Issued Records
                      </small>
                    </div>

                    <h2 className="fw-bold mb-2">
                      {stats?.issued?.total}
                    </h2>

                    <div className="d-flex gap-3">
                      <small className="text-warning fw-semibold">
                        Currently issued: {stats?.issued?.currently_issued}
                      </small>
                      <small className="text-muted">•</small>
                      <small className="text-success fw-semibold">
                        Returned: {stats?.issued?.returned}
                      </small>
                    </div>

                  </div>
                </div>
              </div>

            </div>

            {/* ROW 2 — CATEGORIES, AUTHORS */}
            <div className="row g-3">

              {/* CATEGORIES */}
              <div className="col-md-6">
                <div
                  className="card border-0 shadow-sm h-100"
                  style={{ borderRadius: "14px", cursor: "pointer" }}
                  onClick={() => navigate("/admin/categories")}
                >
                  <div className="card-body p-4">

                    <div className="d-flex align-items-center mb-3">
                      <div
                        className="rounded-circle d-flex justify-content-center align-items-center me-3"
                        style={{
                          width:      "48px",
                          height:     "48px",
                          background: "#fce7f3"
                        }}
                      >
                        <i className="fa-solid fa-layer-group" style={{ color: "#db2777" }}></i>
                      </div>
                      <small className="text-muted fw-semibold text-uppercase" style={{ fontSize: "11px", letterSpacing: "0.5px" }}>
                        Categories
                      </small>
                    </div>

                    <h2 className="fw-bold mb-2">
                      {stats?.categories?.total}
                    </h2>

                    <small className="text-muted">
                      Different genres / sections available.
                    </small>

                  </div>
                </div>
              </div>

              {/* AUTHORS */}
              <div className="col-md-6">
                <div
                  className="card border-0 shadow-sm h-100"
                  style={{ borderRadius: "14px", cursor: "pointer" }}
                  onClick={() => navigate("/admin/authors")}
                >
                  <div className="card-body p-4">

                    <div className="d-flex align-items-center mb-3">
                      <div
                        className="rounded-circle d-flex justify-content-center align-items-center me-3"
                        style={{
                          width:      "48px",
                          height:     "48px",
                          background: "#ffedd5"
                        }}
                      >
                        <i className="fa-solid fa-user-pen" style={{ color: "#ea580c" }}></i>
                      </div>
                      <small className="text-muted fw-semibold text-uppercase" style={{ fontSize: "11px", letterSpacing: "0.5px" }}>
                        Authors
                      </small>
                    </div>

                    <h2 className="fw-bold mb-2">
                      {stats?.authors?.total}
                    </h2>

                    <small className="text-muted">
                      Authors whose books are available in library.
                    </small>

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

export default AdminDashboard;