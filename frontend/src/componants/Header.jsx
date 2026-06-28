import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Header = () => {

  const location = useLocation();
  const navigate = useNavigate();

  // ✅ FIXED
  const adminUser = localStorage.getItem("adminuser");
  const studentUser = localStorage.getItem("studentUser");

  const handleLogout = () => {
    localStorage.removeItem("adminuser");
    navigate("/admin/login");
  };

  const handleStudentLogout = () => {
    localStorage.removeItem("studentUser");
    localStorage.removeItem("role");
    navigate("/user/login");
  };

  const isActive = (path) =>
    location.pathname === path
      ? "text-primary fw-semibold"
      : "";

  return (

    <nav className="navbar navbar-expand-lg bg-white border-bottom shadow-sm sticky-top">

      <div className="container">

        {/* Logo */}
        <Link
          className="navbar-brand d-flex align-items-center gap-2 me-5"
          to="/"
        >

          <span
            className="d-flex align-items-center justify-content-center rounded-circle"
            style={{
              width: "36px",
              height: "36px",
              background: "#4f46e5",
              color: "#fff",
            }}
          >
            <i className="fa-solid fa-book-open-reader"></i>
          </span>

          <span className="fw-bold">
            Smart Library
          </span>

        </Link>

        {/* Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#nav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="nav">

          <ul className="navbar-nav ms-auto align-items-center gap-2">

            {/* ================= PUBLIC ================= */}
            {!adminUser && !studentUser && (
              <>

                <li className="nav-item mx-1 d-flex align-items-center">
                  <Link
                    className="nav-link d-flex align-items-center gap-1 px-2 py-1 rounded-2 text-dark"
                    to="/"
                  >
                    <i className="fa-solid fa-house"></i>
                    Home
                  </Link>
                </li>

                <li className="nav-item mx-1 d-flex align-items-center">
                  <Link
                    className="nav-link d-flex align-items-center gap-1 px-2 py-1 rounded-2 text-dark"
                    to="/user/login"
                  >
                    <i className="fa-solid fa-user"></i>
                    User Login
                  </Link>
                </li>

                <li className="nav-item mx-1 d-flex align-items-center">
                  <Link
                    className="nav-link d-flex align-items-center gap-1 px-2 py-1 rounded-2 text-dark"
                    to="/user/signup"
                  >
                    <i className="fa-solid fa-user-plus"></i>
                    User Signup
                  </Link>
                </li>

                <li className="nav-item mx-1 d-flex align-items-center">
                  <Link
                    className="btn btn-primary btn-sm d-flex align-items-center gap-1"
                    to="/admin/login"
                  >
                    <i className="fa-solid fa-shield-halved"></i>
                    Admin Login
                  </Link>
                </li>

              </>
            )}

            {/* ================= ADMIN ================= */}
            {adminUser && !studentUser && (
              <>

                <li className="nav-item mx-1 d-flex align-items-center">
                  <Link
                    className={`nav-link d-flex align-items-center gap-1 ${isActive("/admin/dashboard")}`}
                    to="/admin/dashboard"
                  >
                    <i className="fa-solid fa-gauge"></i>
                    Dashboard
                  </Link>
                </li>

                {/* Categories */}
                <li className="nav-item dropdown mx-1 d-flex align-items-center">

                  <a
                    className="nav-link dropdown-toggle d-flex align-items-center gap-1"
                    data-bs-toggle="dropdown"
                  >
                    <i className="fa-solid fa-layer-group"></i>
                    Categories
                  </a>

                  <ul className="dropdown-menu">

                    <li>
                      <Link
                        className="dropdown-item"
                        to="/admin/category_add"
                      >
                        Add Category
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="dropdown-item"
                        to="/admin/category_manage"
                      >
                        Manage Category
                      </Link>
                    </li>

                  </ul>

                </li>

                {/* Authors */}
                <li className="nav-item dropdown mx-1 d-flex align-items-center">

                  <a
                    className="nav-link dropdown-toggle d-flex align-items-center gap-1"
                    data-bs-toggle="dropdown"
                  >
                    <i className="fa-solid fa-user-pen"></i>
                    Authors
                  </a>

                  <ul className="dropdown-menu">

                    <li>
                      <Link
                        className="dropdown-item"
                        to="/admin/author_add"
                      >
                        Add Author
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="dropdown-item"
                        to="/admin/author_manage"
                      >
                        Manage Author
                      </Link>
                    </li>

                  </ul>

                </li>

                {/* Books */}
                <li className="nav-item dropdown mx-1 d-flex align-items-center">

                  <a
                    className="nav-link dropdown-toggle d-flex align-items-center gap-1"
                    data-bs-toggle="dropdown"
                  >
                    <i className="fa-solid fa-book"></i>
                    Books
                  </a>

                  <ul className="dropdown-menu">

                    <li>
                      <Link
                        className="dropdown-item"
                        to="/admin/book_add"
                      >
                        Add Book
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="dropdown-item"
                        to="/admin/book_manage"
                      >
                        Manage Book
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="dropdown-item"
                        to="/admin/issued-books"
                      >
                        Issued Book
                      </Link>
                    </li>

                  </ul>

                </li>

                <li className="nav-item mx-1 d-flex align-items-center">
                  <Link
                    className="nav-link d-flex align-items-center gap-1"
                    to="/admin/manage_student"
                  >
                    <i className="fa-solid fa-users"></i>
                    Students
                  </Link>
                </li>

                 <li className="nav-item">
                  <Link
                    className={`nav-link ${isActive("/admin/issue_book")}`}
                    to="/admin/issue_book"
                  >
                    <i className="fa-solid fa-receipt me-1"></i>
                    Issue Books
                  </Link>
                </li>

                <li className="nav-item mx-1 d-flex align-items-center">
                  <Link
                    className="nav-link d-flex align-items-center gap-1"
                    to="/admin/change_password"
                  >
                    <i className="fa-solid fa-key"></i>
                    Change Password
                  </Link>
                </li>

                <li className="nav-item mx-1 d-flex align-items-center">
                  <button
                    className="btn btn-outline-danger btn-sm d-flex align-items-center gap-1"
                    onClick={handleLogout}
                  >
                    <i className="fa-solid fa-right-from-bracket"></i>
                    Logout
                  </button>
                </li>

              </>
            )}

            {/* ================= STUDENT ================= */}
            {studentUser && (
              <>

                <li className="nav-item">
                  <Link
                    className={`nav-link ${isActive("/user/dashboard")}`}
                    to="/user/dashboard"
                  >
                    <i className="fa-solid fa-gauge me-1"></i>
                    Dashboard
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    className={`nav-link ${isActive("/user/book")}`}
                    to="/user/book"
                  >
                    <i className="fa-solid fa-book-open me-1"></i>
                    My Library
                  </Link>
                </li>

                 <li className="nav-item">
                  <Link
                    className={`nav-link ${isActive("/student/my-issued-books")}`}
                    to="/student/my-issued-books"
                  >
                    <i className="fa-solid fa-book-bookmark me-1"></i>
                    Issued books
                  </Link>
                </li>

               

                {/* ACCOUNT */}
                <li className="nav-item dropdown mx-1 d-flex align-items-center">

                  <a
                    className="nav-link dropdown-toggle d-flex align-items-center gap-1"
                    data-bs-toggle="dropdown"
                  >
                    <i className="fa-solid fa-circle-user me-1"></i>
                    My Account
                  </a>

                  <ul className="dropdown-menu">

                    <li>
                      <Link
                        className="dropdown-item"
                        to="/user/profile"
                      >
                        <i className="fa-solid fa-id-badge me-1"></i>
                        Profile
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="dropdown-item"
                        to="/user/change_password"
                      >
                        <i className="fa-solid fa-key me-1"></i>
                        Change Password
                      </Link>
                    </li>

                    <hr />

                    <li>
                      <button
                        type="button"
                        className="dropdown-item text-danger"
                        onClick={handleStudentLogout}
                      >
                        <i className="fa-solid fa-right-from-bracket me-1"></i>
                        Logout
                      </button>
                    </li>

                  </ul>

                </li>

              </>
            )}

          </ul>

        </div>

      </div>

    </nav>

  );

};

export default Header;