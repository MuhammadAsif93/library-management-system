import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";

const ManageBook = () => {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [authors, setAuthors] = useState([]);

  const [editId, setEditId] = useState(null);

  const [editTitle, setEditTitle] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [editAuthor, setEditAuthor] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editIsbn, setEditIsbn] = useState("");
  const [editQuantity, setEditQuantity] = useState("");

  const [editCoverImage, setEditCoverImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const adminUser = localStorage.getItem("adminuser");

  useEffect(() => {
    if (!adminUser) {
      navigate("/admin/login");
    } else {
      fetchBooks();
      fetchCategories();
      fetchAuthors();
    }
  }, []);

  // ================= FETCH =================
  const fetchBooks = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/books/");
      setBooks(res.data.books || []);
    } catch {
      toast.error("Failed to load books");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/categories/");
    setCategories(res.data.categories || []);
  };

  const fetchAuthors = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/authors/");
    setAuthors(res.data.authors || []);
  };

  // ================= EDIT =================
  const editBook = (book) => {
    setEditId(book.id);
    setEditTitle(book.title);
    setEditCategory(book.category);
    setEditAuthor(book.author);
    setEditPrice(book.price);
    setEditIsbn(book.isbn || "");
    setEditQuantity(book.quantity || "");
    setImagePreview(book.cover_image || "");
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditTitle("");
    setEditCategory("");
    setEditAuthor("");
    setEditPrice("");
    setEditIsbn("");
    setEditQuantity("");
    setEditCoverImage(null);
    setImagePreview("");
  };

  // ================= LIVE SYNC FIX =================
  useEffect(() => {
    if (!editId) return;

    const updatedBook = books.find((b) => b.id === editId);

    // ❌ book deleted from other side
    if (!updatedBook) {
      toast.error("Book removed from system");
      cancelEdit();
      return;
    }

    // 🔄 sync latest data
    setEditTitle(updatedBook.title);
    setEditCategory(updatedBook.category);
    setEditAuthor(updatedBook.author);
    setEditPrice(updatedBook.price);
    setEditIsbn(updatedBook.isbn || "");
    setEditQuantity(updatedBook.quantity || "");
    setImagePreview(updatedBook.cover_image || "");
  }, [books, editId]);

  // ================= UPDATE =================
  const updateBook = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("title", editTitle);
      formData.append("category", editCategory);
      formData.append("author", editAuthor);
      formData.append("price", editPrice);
      formData.append("isbn", editIsbn);
      formData.append("quantity", editQuantity);

      if (editCoverImage instanceof File) {
        formData.append("cover_image", editCoverImage);
      }

      const res = await axios.put(
        `http://127.0.0.1:8000/api/update_book/${editId}/`,
        formData
      );

      if (res.data.success) {
        toast.success("Book updated successfully");
        fetchBooks();
        cancelEdit();
      }
    } catch (err) {
      console.log(err);
      toast.error("Update failed");
    }
  };

  // ================= DELETE =================
  const deleteBook = async (id) => {
    if (!window.confirm("Delete this book?")) return;

    try {
      const res = await axios.delete(
        `http://127.0.0.1:8000/api/delete_book/${id}/`
      );

      if (res.data.success) {
        toast.success("Deleted successfully");
        fetchBooks();

        // ❌ if deleting same book in edit mode
        if (editId === id) {
          cancelEdit();
        }
      }
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="py-5" style={{ background: "linear-gradient(135deg,#f3f4ff,#fdfbff)", minHeight: "100vh" }}>
      <div className="container">

        {/* HEADER */}
        <div className="row mb-4">
          <div className="col-md-11 mx-auto d-flex justify-content-between align-items-center">
            <div>
              <h3 className="fw-bold">Manage Books</h3>
              <p className="text-muted">View, edit and delete books</p>
            </div>

            <Link to="/admin/book_add" className="btn btn-outline-primary">
              Add New
            </Link>
          </div>
        </div>

        <div className="row g-4">

          {/* LEFT EDIT */}
          <div className="col-lg-5">
            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-body p-4">

                <h5 className="fw-bold mb-4">
                  {editId ? "Edit Book" : "Select Book"}
                </h5>

                {editId ? (
                  <form onSubmit={updateBook}>

                    <input className="form-control mb-2" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} placeholder="Title" />

                    <select className="form-select mb-2" value={editCategory} onChange={(e) => setEditCategory(e.target.value)}>
                      <option>Select Category</option>
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>

                    <select className="form-select mb-2" value={editAuthor} onChange={(e) => setEditAuthor(e.target.value)}>
                      <option>Select Author</option>
                      {authors.map((a) => (
                        <option key={a.id} value={a.id}>{a.name}</option>
                      ))}
                    </select>

                    <input className="form-control mb-2" value={editPrice} onChange={(e) => setEditPrice(e.target.value)} placeholder="Price" />

                    <input className="form-control mb-2" value={editIsbn} onChange={(e) => setEditIsbn(e.target.value)} placeholder="ISBN" />

                    <input className="form-control mb-2" value={editQuantity} onChange={(e) => setEditQuantity(e.target.value)} placeholder="Quantity" />

                    <input
                      type="file"
                      className="form-control mb-2"
                      onChange={(e) => {
                        setEditCoverImage(e.target.files[0]);
                        setImagePreview(URL.createObjectURL(e.target.files[0]));
                      }}
                    />

                    {imagePreview && (
                      <img src={imagePreview} width="90" className="rounded border mb-3" />
                    )}

                    <div className="d-flex gap-2">
                      <button className="btn btn-primary w-100">Update</button>
                      <button type="button" className="btn btn-secondary w-100" onClick={cancelEdit}>Cancel</button>
                    </div>

                  </form>
                ) : (
                  <p className="text-muted">Click edit to modify book</p>
                )}

              </div>
            </div>
          </div>

          {/* RIGHT LIST */}
          <div className="col-lg-7">
            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-body p-4">

                <h5 className="fw-bold mb-4">Books Listing</h5>

                {loading ? (
                  <div className="text-center py-5">
                    <div className="spinner-border"></div>
                  </div>
                ) : (
                  <table className="table align-middle">
                    <thead className="table-light">
                      <tr>
                        <th>#</th>
                        <th>Book</th>
                        <th>Category</th>
                        <th>Author</th>
                        <th>Price</th>
                        <th>Qty</th>
                        <th>Action</th>
                      </tr>
                    </thead>

                    <tbody>
                      {books.map((book, i) => (
                        <tr key={book.id}>
                          <td>{i + 1}</td>

                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <img src={book.cover_image} width="50" height="65" className="rounded border" />
                              <div>{book.title}</div>
                            </div>
                          </td>

                          <td>{book.category_name}</td>
                          <td>{book.author_name}</td>
                          <td>₹ {book.price}</td>
                          <td>{book.quantity}</td>

                          <td>
                            <button className="btn btn-sm btn-primary me-2" onClick={() => editBook(book)}>
                              Edit
                            </button>

                            <button className="btn btn-sm btn-danger" onClick={() => deleteBook(book.id)}>
                              Delete
                            </button>
                          </td>

                        </tr>
                      ))}
                    </tbody>

                  </table>
                )}

              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default ManageBook;