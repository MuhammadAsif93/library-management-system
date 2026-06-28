import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const StudentsBook = () => {

  const [books, setBooks] = useState([]);
  const [filter, setFilter] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  // ================= FETCH MY LIBRARY =================
  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://127.0.0.1:8000/api/user/books/");
      // BUG FIX 2: debug console.log remove kiya — production mein nahi hona chahiye
      setBooks(response.data);
      setFilter(response.data);
    } catch (error) {
      toast.error("Failed to load books");
    } finally {
      setLoading(false);
    }
  };

  // FIRST LOAD — auth check + fetch
  useEffect(() => {
    const studentUser = JSON.parse(localStorage.getItem("studentUser"));

    if (!studentUser) {
      navigate("/user/login");
      return;
    }

    fetchBooks();
  }, []);

  // SEARCH LIVE
  useEffect(() => {
    const term = search.trim().toLowerCase();

    if (!term) {
      setFilter(books);
      return;
    }

    const filteredBooks = books.filter(
      (book) =>
        book.title.toLowerCase().includes(term) ||
        book.author_name.toLowerCase().includes(term) ||
        book.isbn.toLowerCase().includes(term)
    );

    setFilter(filteredBooks);
  }, [search, books]);

  const getCoverUrl = (book) => {
    if (!book.cover_image) {
      return null;
    }
    if (book.cover_image.startsWith("http")) {
      return book.cover_image;
    }
    return `http://127.0.0.1:8000/${book.cover_image}`;
  };

  const isAvailable = (book) => {
    return book.available_quantity > 0;
  };

  return (
    <div className="py-4" style={{ background: "#f5f7ff" }}>
      <div className="container">

        {/* HEADER */}
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
          <div>
            <h3 className="mb-1 fw-bold d-flex align-items-center gap-2">
              <span
                className="rounded-circle d-flex align-items-center justify-content-center"
                style={{ width: "45px", height: "45px", background: "#e0e7ff" }}
              >
                <i className="fa-solid fa-book text-primary"></i>
              </span>
              Available Books
            </h3>
            <p className="text-muted">
              Explore all issued books in your account with quantity and availability.
            </p>
          </div>

          {/* SEARCH */}
          <div className="d-flex justify-content-end mb-4">
            <div style={{ width: "100%", maxWidth: "350px" }}>
              <input
                type="text"
                className="form-control shadow-sm"
                placeholder="Search by title, author or ISBN..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ padding: "10px 10px" }}
              />
            </div>
          </div>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status"></div>
            <span className="mt-3 text-muted d-block">Loading..</span>
          </div>
        )}

        {/* EMPTY STATE */}
        {!loading && filter.length === 0 && (
          <div className="text-center my-5">
            <i className="fa-solid fa-book-open-reader fa-3x text-muted"></i>
            <p className="mt-3 text-muted">No books found.</p>
          </div>
        )}

        {/* BOOKS GRID */}
        {!loading && filter.length > 0 && (
          <div className="row g-4">
            {filter.map((book) => (
              <div className="col-md-4" key={book.id}>
                <div className="card border-0 shadow-sm h-100 rounded-4">

                  <div className="bg-light d-flex align-items-center justify-content-center" style={{ height: "200px" }}>
                    {getCoverUrl(book) ? (
                      <img
                        src={getCoverUrl(book)}
                        alt={book.title}
                        style={{ maxHeight: "180px", objectFit: "contain" }}
                        onError={(e) => {
                          e.target.style.display = "none";
                          e.target.nextSibling.style.display = "flex";
                        }}
                      />
                    ) : null}
                    <div
                      className="text-muted text-center"
                      style={{
                        display: getCoverUrl(book) ? "none" : "flex",
                        flexDirection: "column",
                        alignItems: "center"
                      }}
                    >
                      <i className="fa-solid fa-book fa-2x text-muted mb-1"></i>
                      <div className="small">No cover</div>
                    </div>
                  </div>

                  <div className="card-body d-flex flex-column">
                    <h6 className="mb-1 text-truncate">{book.title}</h6>
                    <p className="small mb-1">
                      <i className="fa-solid fa-user-pen"></i> by {book.author_name}
                    </p>
                    <p className="small mb-1">
                      <span className="badge text-primary border-primary-subtle">
                        <i className="fa-solid fa-tag"> {book.category_name}</i>
                      </span>
                    </p>

                    <p className="mb-1 small text-muted">
                      <i className="fa-solid fa-barcode"></i> ISBN: {book.isbn}
                    </p>

                    <div className="d-flex justify-content-between align-items-center mt-2">
                      <span className="fw-semibold text-success">
                        Fine: ₹ {book.price}
                      </span>
                      <span
                        className={`badge px-3 py-2 rounded-pill ${
                          isAvailable(book)
                            ? "bg-success-subtle text-success"
                            : "bg-danger-subtle text-danger border border-danger"
                        }`}
                      >
                        {isAvailable(book)
                          ? `available (${book.available_quantity})`
                          : "not available"}
                      </span>
                    </div>

                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default StudentsBook;