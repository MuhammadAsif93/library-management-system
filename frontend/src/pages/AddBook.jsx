import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddBook = () => {
  const [title, setTitle] = useState("");
  const [isbn, setIsbn] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [category, setCategory] = useState("");
  const [author, setAuthor] = useState("");
  const [coverImage, setCoverImage] =
    useState(null);

  const [categories, setCategories] = useState(
    []
  );

  const [authors, setAuthors] = useState([]);

  const [books, setBooks] = useState([]);

  const [loading, setLoading] = useState(false);

  const [loadingDropdowns, setLoadingDropdown] =
    useState(false);

  const adminUser =
    localStorage.getItem("adminuser");

  const navigate = useNavigate();

  const fileRef = useRef();

  useEffect(() => {
    if (!adminUser) {
      navigate("/admin/login");
    } else {
      fetchDropdownData();
      fetchBooks();
    }
  }, []);

  // FETCH AUTHORS & CATEGORIES
  // FETCH AUTHORS & CATEGORIES
const fetchDropdownData = async () => {

  setLoadingDropdown(true);

  try {

    const [authRes, catRes] = await Promise.all([

      axios.get(
        "http://127.0.0.1:8000/api/authors/"
      ),

      axios.get(
        "http://127.0.0.1:8000/api/categories/"
      ),

    ]);

    // CATEGORY FIX
    const activeCat =
      catRes.data.categories.filter(
        (c) => c.is_active
      );

    setCategories(activeCat);

    // AUTHOR FIX
    setAuthors(authRes.data.authors);

  } catch (err) {

    console.log(err);

    toast.error(
      "Failed to fetch authors/categories"
    );

  } finally {

    setLoadingDropdown(false);

  }
};
  // FETCH BOOKS
  const fetchBooks = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/api/books/"
      );

      setBooks(res.data.books || []);
    } catch (err) {
      console.log(err);

      toast.error("Failed to fetch books");
    }
  };

  // ADD BOOK
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("title", title);

      formData.append("category", category);

      formData.append("author", author);

      formData.append("isbn", isbn);

      formData.append("price", price);

      formData.append("quantity", quantity);

      if (coverImage) {
        formData.append(
          "cover_image",
          coverImage
        );
      }

      const res = await axios.post(
        "http://127.0.0.1:8000/api/books/add/",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      if (res.data.success) {
        toast.success(
          res.data.message || "Book Added"
        );

        // RESET FORM
        setTitle("");
        setCategory("");
        setAuthor("");
        setIsbn("");
        setPrice("");
        setQuantity("");
        setCoverImage(null);

        // RESET FILE INPUT
        if (fileRef.current) {
          fileRef.current.value = "";
        }

        fetchBooks();
      } else {
        toast.error(
          res.data.message ||
            "Failed to add book"
        );
      }
    } catch (err) {
      console.log(err);

      if (err.response) {
        toast.error(
          err.response.data.message ||
            "Server Error"
        );
      } else {
        toast.error(
          err.message ||
            "Something went wrong"
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="py-5"
      style={{
        background:
          "linear-gradient(135deg,#f5f7ff,#fdfdff)",
        minHeight: "100vh",
      }}
    >
      <div className="container">
        {/* HEADING */}
        <div className="row mb-4">
          <div className="col-md-8 mx-auto text-center">
            <h2 className="fw-bold mb-2">
              <i className="fa-solid fa-book text-primary me-2"></i>
              Add Book
            </h2>

            <p className="text-muted">
              Create new book by filling the form
              below.
            </p>
          </div>
        </div>

        {/* FORM CARD */}
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div
              className="card border-0 shadow-sm rounded-4"
              style={{
                background: "#fff",
              }}
            >
              <div className="card-body p-4 p-md-5">
                {loadingDropdowns ? (
                  <div className="text-center py-5">
                    <span className="spinner-border text-primary"></span>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    {/* ROW 1 */}
                    <div className="row g-4">
                      {/* BOOK NAME */}
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">
                          Book Name
                        </label>

                        <input
                          type="text"
                          className="form-control form-control-lg"
                          placeholder="e.g. Python for Beginners"
                          required
                          value={title}
                          onChange={(e) =>
                            setTitle(
                              e.target.value
                            )
                          }
                        />
                      </div>

                      {/* CATEGORY */}
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">
                          Category
                        </label>

                        <select
                          className="form-select form-select-lg"
                          required
                          value={category}
                          onChange={(e) =>
                            setCategory(
                              e.target.value
                            )
                          }
                        >
                          <option value="">
                            -- Select Category --
                          </option>

                          {categories.map((cat) => (
                            <option
                              key={cat.id}
                              value={cat.id}
                            >
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* AUTHOR */}
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">
                          Author
                        </label>

                        <select
                          className="form-select form-select-lg"
                          required
                          value={author}
                          onChange={(e) =>
                            setAuthor(
                              e.target.value
                            )
                          }
                        >
                          <option value="">
                            -- Select Author --
                          </option>

                          {authors.map((item) => (
                            <option
                              key={item.id}
                              value={item.id}
                            >
                              {item.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* ISBN */}
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">
                          ISBN Number
                        </label>

                        <input
                          type="text"
                          className="form-control form-control-lg"
                          placeholder="Unique ISBN Number"
                          required
                          value={isbn}
                          onChange={(e) =>
                            setIsbn(
                              e.target.value
                            )
                          }
                        />

                        <small className="text-muted">
                          ISBN must be unique
                          for each book
                        </small>
                      </div>

                      {/* PRICE */}
                      <div className="col-md-4">
                        <label className="form-label fw-semibold">
                          Price
                        </label>

                        <input
                          type="number"
                          className="form-control form-control-lg"
                          placeholder="e.g. 199.99"
                          required
                          value={price}
                          onChange={(e) =>
                            setPrice(
                              e.target.value
                            )
                          }
                        />
                      </div>

                      {/* QUANTITY */}
                      <div className="col-md-4">
                        <label className="form-label fw-semibold">
                          Quantity
                        </label>

                        <input
                          type="number"
                          className="form-control form-control-lg"
                          placeholder="e.g. 50"
                          required
                          value={quantity}
                          onChange={(e) =>
                            setQuantity(
                              e.target.value
                            )
                          }
                        />
                      </div>

                      {/* IMAGE */}
                      <div className="col-md-4">
                        <label className="form-label fw-semibold">
                          Book Cover
                        </label>

                        <input
                          ref={fileRef}
                          type="file"
                          className="form-control form-control-lg"
                          onChange={(e) =>
                            setCoverImage(
                              e.target.files[0]
                            )
                          }
                        />
                      </div>
                    </div>

                    {/* BUTTON */}
                    <div className="mt-4">
                      <button
                        type="submit"
                        className="btn btn-primary btn-lg w-100 rounded-3"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2"></span>
                            Adding...
                          </>
                        ) : (
                          <>
                            <i className="fa-solid fa-plus me-2"></i>
                            Add Book
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* BOOK TABLE */}
        <div className="row justify-content-center mt-5">
          <div className="col-lg-10">
            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h5 className="fw-bold mb-0">
                    Existing Books
                  </h5>

                  <span className="badge bg-primary">
                    {books.length} Books
                  </span>
                </div>

                {books.length === 0 ? (
                  <div className="text-center py-4">
                    <p className="text-muted mb-0">
                      No books found
                    </p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table align-middle table-hover">
                      <thead className="table-light">
                        <tr>
                          <th>#</th>
                          <th>Cover</th>
                          <th>Title</th>
                          <th>Author</th>
                          <th>Category</th>
                          <th>Price</th>
                          <th>Qty</th>
                        </tr>
                      </thead>

                      <tbody>
                        {books.map(
                          (book, index) => (
                            <tr key={book.id}>
                              <td>
                                {index + 1}
                              </td>

                              <td>
                                {book.cover_image ? (
                                  <img
                                    src={
                                      book.cover_image
                                    }
                                    alt=""
                                    width="55"
                                    height="70"
                                    style={{
                                      objectFit:
                                        "cover",
                                      borderRadius:
                                        "8px",
                                    }}
                                  />
                                ) : (
                                  <div
                                    className="bg-light d-flex align-items-center justify-content-center"
                                    style={{
                                      width: "55px",
                                      height:
                                        "70px",
                                      borderRadius:
                                        "8px",
                                    }}
                                  >
                                    <i className="fa-solid fa-book text-muted"></i>
                                  </div>
                                )}
                              </td>

                              <td className="fw-semibold">
                                {book.title}
                              </td>

                              <td>
                                {
                                  book.author_name
                                }
                              </td>

                              <td>
                                <span className="badge bg-light text-dark border">
                                  {
                                    book.category_name
                                  }
                                </span>
                              </td>

                              <td>
                                ₹ {book.price}
                              </td>

                              <td>
                                <span className="badge bg-success">
                                  {
                                    book.quantity
                                  }
                                </span>
                              </td>
                            </tr>
                          )
                        )}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddBook;