import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddAuthor = () => {
  const [name, setName] = useState("");
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(false);

  const adminUser = localStorage.getItem("adminuser");
  const navigate = useNavigate();

  useEffect(() => {
    if (!adminUser) {
      navigate("/admin/login");
    } else {
      fetchAuthors();
    }
  }, []);

  // Fetch Authors
  const fetchAuthors = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/api/authors/"
      );

      setAuthors(res.data.authors);
    } catch (err) {
      console.log(err);
      toast.error("Failed to fetch authors");
    }
  };

  // Add Author
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/authors/add/",
        {
          name,
        }
      );

      if (res.data.success) {
        toast.success(res.data.message || "Author Created");

        setName("");

        fetchAuthors();
      } else {
        toast.error(res.data.message || "Failed to create author");
      }
    } catch (err) {
      console.log(err);

      if (err.response) {
        toast.error(err.response.data.message || "Server Error");
      } else {
        toast.error(err.message || "Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="py-5"
      style={{
        background: "linear-gradient(135deg,#f3f4ff,#fdfbff)",
        minHeight: "100vh",
      }}
    >
      <div className="container">

        {/* Heading */}
        <div className="row mb-4">
          <div className="col-md-8 mx-auto">
            <div className="mb-4 text-center">

              <h4 className="fw-semibold mb-1">
                <i className="fa-solid fa-user-pen text-primary me-2"></i>
                Add Authors
              </h4>

              <p className="text-muted small">
                Create new book authors and manage their details
              </p>

            </div>
          </div>
        </div>

        <div className="row g-4">

          {/* Form Section */}
          <div className="col-md-5">

            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-body p-4">

                <form onSubmit={handleSubmit}>

                  <div className="mb-3">
                    <label className="form-label small fw-medium">
                      Author Name
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. J.K. Rowling, George R.R Martin"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-100"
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
                        Add Author
                      </>
                    )}
                  </button>

                </form>

              </div>
            </div>

          </div>

          {/* Table Section */}
          <div className="col-md-7">

            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-body p-4">

                <h6 className="fw-semibold mb-3">
                  Existing Authors
                </h6>

                {authors.length === 0 ? (

                  <p className="text-muted small">
                    No authors found. Add your first author from the form.
                  </p>

                ) : (

                  <div className="table-responsive">

                    <table className="table table-striped table-hover">

                      <thead className="small text-muted">
                        <tr>
                          <th>#</th>
                          <th>Name</th>
                          <th>Created</th>
                        </tr>
                      </thead>

                      <tbody>

                        {authors.map((author, index) => (
                          <tr key={author.id}>

                            <td>{index + 1}</td>

                            <td>{author.name}</td>

                            <td>
                              {new Date(
                                author.created_at
                              ).toLocaleDateString("en-GB")}
                            </td>

                          </tr>
                        ))}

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

export default AddAuthor;