import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const ManageAuthors = () => {
  const [editName, setEditName] = useState("");
  const [editId, setEditId] = useState(null);

  const [loadingList, setLoadingList] = useState(false);
  const [saving, setSaving] = useState(false);

  const [authors, setAuthors] = useState([]);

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
    setLoadingList(true);

    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/api/authors/"
      );

      setAuthors(res.data.authors);

    } catch (err) {
      console.log(err);
      toast.error("Failed to fetch authors");
    } finally {
      setLoadingList(false);
    }
  };

  // Start Edit
  const startEdit = (author) => {
    setEditId(author.id);
    setEditName(author.name);
  };

  // Cancel Edit
  const cancelEdit = () => {
    setEditId(null);
    setEditName("");
  };

  // Update Author
  const handleUpdate = async (e) => {
    e.preventDefault();

    setSaving(true);

    try {
      const res = await axios.put(
        `http://127.0.0.1:8000/api/update_author/${editId}/`,
        {
          name: editName,
        }
      );

      if (res.data.success) {
        toast.success(res.data.message || "Author Updated");

        cancelEdit();

        fetchAuthors();
      } else {
        toast.error(res.data.message || "Update failed");
      }

    } catch (err) {
      console.log(err);

      if (err.response) {
        toast.error(err.response.data.message || "Server Error");
      } else {
        toast.error(err.message || "Something went wrong");
      }

    } finally {
      setSaving(false);
    }
  };

  // Delete Author
  const handleDelete = async (id) => {

    const ok = window.confirm(
      "Are you sure want to delete this author?"
    );

    if (!ok) return;

    try {
      const res = await axios.delete(
        `http://127.0.0.1:8000/api/delete_author/${id}/`
      );

      if (res.data.success) {

        toast.success(res.data.message || "Author Deleted");

        setAuthors((prev) =>
          prev.filter((a) => a.id !== id)
        );

        cancelEdit();

      } else {
        toast.error(res.data.message || "Delete failed");
      }

    } catch (err) {
      console.log(err);

      if (err.response) {
        toast.error(err.response.data.message || "Server Error");
      } else {
        toast.error(err.message || "Something went wrong");
      }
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

        {/* Header */}
        <div className="row mb-4">
          <div className="col-md-11 mx-auto d-flex justify-content-between align-items-center">

            <div className="mb-4 text-center">
              <h4 className="fw-semibold mb-1">
                <i className="fa-solid fa-user-pen text-primary me-2"></i>
                Manage Authors
              </h4>

              <p className="text-muted small">
                View, edit and delete authors
              </p>
            </div>

            <button
              className="btn btn-outline-primary btn-sm"
              onClick={() => navigate("/admin/add_author")}
            >
              Add New
            </button>

          </div>
        </div>

        <div className="row g-4">

          {/* Edit Form */}
          <div className="col-md-5">

            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-body p-4">

                <h6 className="fw-semibold mb-3">
                  {editId
                    ? "Edit Author"
                    : "Select an author to edit"}
                </h6>

                {editId ? (

                  <form onSubmit={handleUpdate}>

                    <div className="mb-3">
                      <label className="form-label small fw-medium">
                        Author Name
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter author name"
                        required
                        value={editName}
                        onChange={(e) =>
                          setEditName(e.target.value)
                        }
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary w-100"
                      disabled={saving}
                    >
                      {saving ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Updating...
                        </>
                      ) : (
                        <>
                          <i className="fa-solid fa-pen me-2"></i>
                          Update Author
                        </>
                      )}
                    </button>

                  </form>

                ) : (

                  <p className="text-muted small">
                    Click on the Edit button to modify an author.
                  </p>

                )}

              </div>
            </div>

          </div>

          {/* Table */}
          <div className="col-md-7">

            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-body p-4">

                <h6 className="fw-semibold mb-3">
                  Authors Listing
                </h6>

                {loadingList ? (

                  <div className="text-center py-4">
                    <div className="spinner-border text-primary"></div>
                  </div>

                ) : authors.length === 0 ? (

                  <p className="text-muted small">
                    No authors found.
                  </p>

                ) : (

                  <div className="table-responsive">

                    <table className="table table-striped table-hover">

                      <thead className="small text-muted">
                        <tr>
                          <th>#</th>
                          <th>Name</th>
                          <th>Created</th>
                          <th>Updated</th>
                          <th className="text-center">
                            Action
                          </th>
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

                            <td>
                              {new Date(
                                author.updated_at
                              ).toLocaleDateString("en-GB")}
                            </td>

                            <td className="text-center">

                              <button
                                className="btn btn-sm btn-outline-primary me-2"
                                onClick={() => startEdit(author)}
                              >
                                <i className="fa-solid fa-pen-to-square me-1"></i>
                                Edit
                              </button>

                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() =>
                                  handleDelete(author.id)
                                }
                              >
                                <i className="fa-solid fa-trash-can me-1"></i>
                                Delete
                              </button>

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

export default ManageAuthors;