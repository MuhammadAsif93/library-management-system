// IssuedBook.jsx

import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const IssueBook = () => {

  const [studentId, setStudentId] = useState("");
  const [student, setStudent] = useState(null);

  const [bookQuery, setBookQuery] = useState("");
  const [book, setBook] = useState(null);

  const [remark, setRemark] = useState("");

  const [studentLoading, setStudentLoading] = useState(false);
  const [bookLoading, setBookLoading] = useState(false);

  const [issueLoading, setIssueLoading] = useState(false);

  const navigate = useNavigate();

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
  // FETCH STUDENT
  // ======================================
  const handleFetchStudent = async () => {

    if (!studentId) {
      toast.error("Please enter student ID");
      return;
    }

    setStudent(null);

    try {

      setStudentLoading(true);

      const response = await axios.get(
        `http://127.0.0.1:8000/api/students/by-id/?student_id=${studentId}`
      );

      if (response.data.success) {

        setStudent(response.data.student);

        toast.success("Student found");

      }

    } catch (error) {

      toast.error(
        error.response?.data?.message || "Student not found"
      );

    } finally {

      setStudentLoading(false);

    }

  };

  // ======================================
  // FETCH BOOK
  // ======================================
  const handleFetchBook = async () => {

    if (!bookQuery) {

      toast.error("Please enter ISBN or Book Title");

      return;
    }

    setBook(null);

    try {

      setBookLoading(true);

      const response = await axios.get(
        `http://127.0.0.1:8000/api/books/lookup/?query=${bookQuery}`
      );

     if (response.data.success) {

  console.log("BOOK:", response.data.book);
  console.log("IMAGE:", response.data.book.cover_image);

  setBook(response.data.book);
  toast.success("Book found");

}

    } catch (error) {

      toast.error(
        error.response?.data?.message || "Book not found"
      );

    } finally {

      setBookLoading(false);

    }

  };

  // ======================================
  // ISSUE BOOK
  // ======================================
  const handleIssueBook = async () => {

    if (!student) {
      toast.error("Please find student");
      return;
    }

    if (!book) {
      toast.error("Please find book");
      return;
    }

    try {

      setIssueLoading(true);

      const response = await axios.post(
        "http://127.0.0.1:8000/api/issue_lookup/",
        {
          student_id: student.student_id,
          book_id: book.id,
          remark: remark
        }
      );

      if (response.data.success) {

        toast.success(response.data.message);

        setStudentId("");
        setStudent(null);

        setBookQuery("");
        setBook(null);

        setRemark("");

      }

    } catch (error) {

      toast.error(
        error.response?.data?.message || "Something went wrong"
      );

    } finally {

      setIssueLoading(false);

    }

  };

  return (

    <div
      className="py-5"
      style={{
        background: "#f4f5fa",
        minHeight: "100vh"
      }}
    >

      <div className="container">

        <div className="row">

          <div className="col-md-11 mx-auto">

            {/* HEADER */}
            <div className="d-flex justify-content-between align-items-center mb-4">

              <div>

                <h4 className="fw-bold mb-1">

                  <i className="fa-solid fa-book text-primary me-2"></i>

                  Issue a New Book

                </h4>

                <p className="text-muted small mb-0">

                  Search student and book, then issue the book with a remark.

                </p>

              </div>

              <button
                className="btn btn-outline-primary btn-sm"
                onClick={() => navigate("/admin/issued-books")}
              >

                <i className="fa-solid fa-list me-1"></i>

                Manage Issued Books

              </button>

            </div>

            <div className="row g-4">

              {/* LEFT SIDE */}
              <div className="col-lg-7">

                <div
                  className="card border-0 shadow-sm"
                  style={{ borderRadius: "14px" }}
                >

                  <div className="card-body p-4">

                    {/* STUDENT ID */}
                    <div className="mb-4">

                      <label className="form-label fw-semibold">

                        Student ID <span className="text-danger">*</span>

                      </label>

                      <div className="input-group">

                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter Student ID"
                          value={studentId}
                          onChange={(e) =>
                            setStudentId(e.target.value)
                          }
                        />

                        <button
                          className="btn btn-outline-secondary"
                          onClick={handleFetchStudent}
                          disabled={studentLoading}
                        >

                          {
                            studentLoading
                              ? "..."
                              : "Find"
                          }

                        </button>

                      </div>

                      {
                        student && (
                          <small className="text-success fw-semibold">

                            {student.full_name} ({student.email})

                          </small>
                        )
                      }

                    </div>

                    {/* BOOK */}
                    <div className="mb-4">

                      <label className="form-label fw-semibold">

                        ISBN Number or Book Title
                        <span className="text-danger">*</span>

                      </label>

                      <div className="input-group">

                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter ISBN or Title"
                          value={bookQuery}
                          onChange={(e) =>
                            setBookQuery(e.target.value)
                          }
                        />

                        <button
                          className="btn btn-outline-secondary"
                          onClick={handleFetchBook}
                          disabled={bookLoading}
                        >

                          {
                            bookLoading
                              ? "..."
                              : "Find"
                          }

                        </button>

                      </div>

                      {
                        book && (
                          <small className="text-success fw-semibold">

                            {book.title} (ISBN: {book.isbn})
                            — Qty: {book.quantity}

                          </small>
                        )
                      }

                    </div>

                    {/* REMARK */}
                    <div className="mb-4">

                      <label className="form-label fw-semibold">

                        Remark <span className="text-danger">*</span>

                      </label>

                      <textarea
                        className="form-control"
                        rows="4"
                        placeholder="e.g Issued for 7 days, handle with care."
                        value={remark}
                        onChange={(e) =>
                          setRemark(e.target.value)
                        }
                      ></textarea>

                    </div>

                    {/* BUTTON */}
                    <button
                      className="btn btn-primary"
                      onClick={handleIssueBook}
                      disabled={issueLoading}
                    >

                      <i className="fa-solid fa-book-open me-2"></i>

                      {
                        issueLoading
                          ? "Issuing..."
                          : "Issue Book"
                      }

                    </button>

                  </div>

                </div>

              </div>

              {/* RIGHT SIDE */}
              <div className="col-lg-5">

                {/* STUDENT CARD */}
                {
                  student && (
                    <div
                      className="card border-0 shadow-sm mb-3"
                      style={{ borderRadius: "14px" }}
                    >

                      <div className="card-body d-flex align-items-center">

                        <div
                          className="bg-light rounded-circle d-flex justify-content-center align-items-center me-3"
                          style={{
                            width: "55px",
                            height: "55px"
                          }}
                        >

                          <i className="fa-solid fa-user text-primary"></i>

                        </div>

                        <div>

                          <small className="text-muted">
                            Student
                          </small>

                          <h6 className="mb-1 fw-bold">

                            {student.full_name}

                          </h6>

                          <small className="text-muted">

                            {student.student_id}
                            {" "}•{" "}
                            {student.email}

                          </small>

                        </div>

                      </div>

                    </div>
                  )
                }

                {/* BOOK CARD */}
               {
  book && (
    <div
      className="card border-0 shadow-sm"
      style={{ borderRadius: "14px" }}
    >

      <div className="card-body d-flex">

        {/* BOOK IMAGE */}
        <img
     src={book.cover_image || "https://via.placeholder.com/70x90"}

          alt=""
          style={{
            width: "70px",
            height: "90px",
            objectFit: "cover",
            borderRadius: "10px"
          }}
          className="me-3"
         
        />
   
        {/* BOOK DETAILS */}
        <div>
 
          <small className="text-muted">
            Book
          </small>

          <h6 className="fw-bold mb-1">
            {book.title}
          </h6>

          <small className="text-muted d-block">
            ISBN: {book.isbn}
          </small>

          <small className="text-muted">
            Qty: {book.quantity}
          </small>
           

        </div>

      </div>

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

export default IssueBook;