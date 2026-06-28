import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const ManageIssuedBooks = () => {

  const [issuedBooks, setIssuedBooks] = useState([]);
  const [loading, setLoading]         = useState(true);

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
  // FETCH ISSUED BOOKS
  // ======================================
  useEffect(() => {
    fetchIssuedBooks();
  }, []);

 const fetchIssuedBooks = async () => {
    try {

      setLoading(true);

      const response = await axios.get(
        "http://127.0.0.1:8000/api/issued-books/"
      );

      if (response.data.success) {
        setIssuedBooks(response.data.issued_books);
      }

    } catch (error) {

      // ✅ Exact error console mein dekho
      console.error("ISSUED BOOKS ERROR:", error.response?.data || error.message);

      toast.error(
        error.response?.data?.message || "Failed to load issued books"
      );

    } finally {
      setLoading(false);
    }
  };

  // ======================================
  // FORMAT DATE — issued_at se sirf date
  // ======================================
  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", {
      month: "numeric",
      day:   "numeric",
      year:  "numeric",
    });
  };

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
                  <i className="fa-solid fa-list-check text-primary me-2"></i>
                  Manage Issued Books
                </h4>
                <p className="text-muted small mb-0">
                  Track all issued books and update return/fine details.
                </p>
              </div>

              <button
                className="btn btn-primary btn-sm"
                onClick={() => navigate("/admin/issue_book")}
              >
                <i className="fa-solid fa-plus me-1"></i>
                Issue New Book
              </button>

            </div>

            {/* TABLE CARD */}
            <div
              className="card border-0 shadow-sm"
              style={{ borderRadius: "14px" }}
            >
              <div className="card-body p-0">

                {/* LOADING */}
                {
                  loading ? (
                    <div className="text-center py-5">
                      <div
                        className="spinner-border text-primary"
                        role="status"
                      ></div>
                      <p className="text-muted mt-2 small">
                        Loading issued books...
                      </p>
                    </div>

                  /* EMPTY */
                  ) : issuedBooks.length === 0 ? (
                    <div className="text-center py-5">
                      <i className="fa-solid fa-book-open fa-2x text-muted mb-2"></i>
                      <p className="text-muted">No issued books found.</p>
                    </div>

                  /* TABLE */
                  ) : (
                    <div className="table-responsive">
                      <table className="table table-hover align-middle mb-0">

                        <thead style={{ background: "#f8f9fc" }}>
                          <tr>
                            <th className="ps-4 py-3 text-muted fw-semibold small">#</th>
                            <th className="py-3 text-muted fw-semibold small">Student Name</th>
                            <th className="py-3 text-muted fw-semibold small">Book Name</th>
                            <th className="py-3 text-muted fw-semibold small">ISBN</th>
                            <th className="py-3 text-muted fw-semibold small">Issued Date</th>
                            <th className="py-3 text-muted fw-semibold small">Return Date</th>
                            <th className="py-3 text-muted fw-semibold small">Action</th>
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

                                {/* STUDENT NAME — full_name from model */}
                                <td className="fw-semibold small">
                                  {item.student_name}
                                </td>

                                {/* BOOK TITLE */}
                                <td className="small">
                                  {item.book_title}
                                </td>

                                {/* ISBN */}
                                <td className="text-muted small">
                                  {item.book_isbn}
                                </td>

                                {/* ISSUED DATE — issued_at from model */}
                                <td className="text-muted small">
                                  {formatDate(item.issued_at)}
                                </td>

                                {/* RETURN STATUS — is_returned from model */}
                               {/* RETURN STATUS — is_returned from model */}
<td className="small">
  {
    item.is_returned ? (
      <div>
        <span className="badge bg-success-subtle text-success d-block mb-1">
          Returned
        </span>
        <small className="text-muted">
          {formatDate(item.returned_at)}
        </small>
      </div>
    ) : (
      <span className="text-danger fw-semibold">
        Not Returned Yet
      </span>
    )
  }
</td>

                                {/* ACTION */}
                                {/* ACTION */}
<td>
  <button
    className="btn btn-outline-primary btn-sm"
    onClick={() =>
      navigate(
        `/admin/issued-book-detail/${item.id}`
      )
    }
  >
    <i className="fa-solid fa-eye me-1"></i>
    Details / Return
  </button>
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

export default ManageIssuedBooks;