import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const ManageCatagory = () => {

  const [name, setName] = useState("");
  const [status, setStatus] = useState("1");

  const [editId, setEditId] = useState(null);

  const [loading, setLoading] = useState(false);

  const [categeries, setCategeries] =
    useState([]);

  const adminUser =
    localStorage.getItem("adminuser");

  const navigate = useNavigate();

  useEffect(() => {

    if (!adminUser) {

      navigate("/admin/login");

    } else {

      fetchCategories();

    }

  }, []);

  // =========================
  // FETCH CATEGORIES
  // =========================
  const fetchCategories = async () => {

    try {

      const res = await axios.get(
        "http://127.0.0.1:8000/api/categories/"
      );

      if (res.data.success) {

        setCategeries(
          res.data.categories
        );

      }

    } catch (err) {

      console.log(err);

      toast.error(
        "Failed to fetch categories"
      );

    }

  };

  // =========================
  // CREATE & UPDATE
  // =========================
  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      let res;

      // UPDATE CATEGORY
      if (editId !== null) {

        res = await axios.put(
          `http://127.0.0.1:8000/api/update_category/${editId}/`,
          {
            name: name,
            status: status,
          }
        );

      }

      // CREATE CATEGORY
      else {

        res = await axios.post(
          "http://127.0.0.1:8000/api/categories/add/",
          {
            name: name,
            status: status,
          }
        );

      }

      if (res.data.success) {

        toast.success(
          res.data.message
        );

        // RESET FORM
        setName("");

        setStatus("1");

        setEditId(null);

        // RELOAD DATA
        fetchCategories();

      } else {

        toast.error(
          res.data.message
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
          "Something went wrong"
        );

      }

    } finally {

      setLoading(false);

    }

  };

  // =========================
  // EDIT CATEGORY
  // =========================
  const handleEdit = (cat) => {

    setEditId(cat.id);

    setName(cat.name);

    setStatus(
      cat.is_active ? "1" : "0"
    );

  };

  // =========================
  // CANCEL EDIT
  // =========================
  const cancelEdit = () => {

    setEditId(null);

    setName("");

    setStatus("1");

  };

  // =========================
  // DELETE CATEGORY
  // =========================
  const handleDelete = async (id) => {

    const ok = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!ok) return;

    try {

      const res = await axios.delete(
        `http://127.0.0.1:8000/api/delete_category/${id}/`
      );

      if (res.data.success) {

        toast.success(
          res.data.message
        );

        fetchCategories();

      } else {

        toast.error(
          "Delete failed"
        );

      }

    } catch (err) {

      console.log(err);

      if (err.response) {

        toast.error(
          err.response.data.message ||
          "Delete failed"
        );

      } else {

        toast.error(
          "Something went wrong"
        );

      }

    }

  };

  return (

    <div
      className="py-5"
      style={{
        background:
          "linear-gradient(135deg,#f3f4ff,#fdfbff)",
        minHeight: "100vh",
      }}
    >

      <div className="container">

        {/* HEADING */}
        <div className="row mb-4">

          <div className="col-md-8 mx-auto">

            <div className="text-center">

              <h4 className="fw-semibold mb-2">

                <i className="fa-solid fa-layer-group text-primary me-2"></i>

                {editId
                  ? "Edit Category"
                  : "Add Category"}

              </h4>

              <p className="text-muted small">

                Create and manage categories

              </p>

            </div>

          </div>

        </div>

        <div className="row g-4">

          {/* LEFT SIDE */}
          <div className="col-md-5">

            <div className="card border-0 shadow-sm rounded-4">

              <div className="card-body p-4">

                <form onSubmit={handleSubmit}>

                  {/* CATEGORY NAME */}
                  <div className="mb-3">

                    <label className="form-label small fw-medium">

                      Category Name

                    </label>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Programming"
                      required
                      value={name}
                      onChange={(e) =>
                        setName(
                          e.target.value
                        )
                      }
                    />

                  </div>

                  {/* STATUS */}
                  <div className="mb-4">

                    <label className="form-label small fw-medium">

                      Status

                    </label>

                    <div className="d-flex gap-4">

                      {/* ACTIVE */}
                      <div className="form-check">

                        <input
                          type="radio"
                          className="form-check-input"
                          value="1"
                          checked={
                            status === "1"
                          }
                          onChange={(e) =>
                            setStatus(
                              e.target.value
                            )
                          }
                          id="active"
                          name="status"
                        />

                        <label
                          className="form-check-label"
                          htmlFor="active"
                        >

                          Active

                        </label>

                      </div>

                      {/* INACTIVE */}
                      <div className="form-check">

                        <input
                          type="radio"
                          className="form-check-input"
                          value="0"
                          checked={
                            status === "0"
                          }
                          onChange={(e) =>
                            setStatus(
                              e.target.value
                            )
                          }
                          id="inactive"
                          name="status"
                        />

                        <label
                          className="form-check-label"
                          htmlFor="inactive"
                        >

                          Inactive

                        </label>

                      </div>

                    </div>

                  </div>

                  {/* BUTTONS */}
                  <div className="d-flex gap-2">

                    <button
                      type="submit"
                      className="btn btn-primary w-100"
                      disabled={loading}
                    >

                      {loading ? (

                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Saving...
                        </>

                      ) : (

                        <>
                          <i className="fa-solid fa-floppy-disk me-2"></i>

                          {editId
                            ? "Update Category"
                            : "Create Category"}

                        </>

                      )}

                    </button>

                    {/* CANCEL BUTTON */}
                    {editId && (

                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={
                          cancelEdit
                        }
                      >

                        Cancel

                      </button>

                    )}

                  </div>

                </form>

              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="col-md-7">

            <div className="card border-0 shadow-sm rounded-4">

              <div className="card-body p-4">

                <h6 className="fw-semibold mb-3">

                  Existing Categories

                </h6>

                {categeries.length === 0 ? (

                  <p className="text-muted small">

                    No categories found

                  </p>

                ) : (

                  <div className="table-responsive">

                    <table className="table table-hover align-middle">

                      <thead>

                        <tr>

                          <th>#</th>

                          <th>Name</th>

                          <th>Status</th>

                          <th>Created</th>

                          <th>Updated</th>

                          <th className="text-center">

                            Action

                          </th>

                        </tr>

                      </thead>

                      <tbody>

                        {categeries.map(
                          (cat, index) => (

                            <tr key={cat.id}>

                              <td>
                                {index + 1}
                              </td>

                              <td>
                                {cat.name}
                              </td>

                              <td>

                                {cat.is_active ? (

                                  <span className="badge bg-success text-light">

                                    Active

                                  </span>

                                ) : (

                                  <span className="badge bg-secondary text-light">

                                    Inactive

                                  </span>

                                )}

                              </td>

                              <td>

                                {new Date(
                                  cat.created_at
                                ).toLocaleDateString()}

                              </td>

                              <td>

                                {new Date(
                                  cat.updated_at
                                ).toLocaleDateString()}

                              </td>

                              {/* ACTION */}
                              <td className="text-center">

                                {/* EDIT */}
                                <button
                                  className="btn btn-sm btn-outline-primary me-2"
                                  onClick={() =>
                                    handleEdit(cat)
                                  }
                                >

                                  <i className="fa-solid fa-pen-to-square me-1"></i>

                                  Edit

                                </button>

                                {/* DELETE */}
                                <button
                                  className="btn btn-sm btn-outline-danger"
                                  onClick={() =>
                                    handleDelete(cat.id)
                                  }
                                >

                                  <i className="fa-solid fa-trash me-1"></i>

                                  Delete

                                </button>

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

export default ManageCatagory;