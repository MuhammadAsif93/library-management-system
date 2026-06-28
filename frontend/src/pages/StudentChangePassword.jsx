import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const StudentChangePassword = () => {

  const [form, setForm] = useState({
    current_password: "",
    new_password: "",
    confirm_password: "",
  });

  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  const studentUser = JSON.parse(
    localStorage.getItem("studentUser")
  );

  // ================= AUTH CHECK =================
  useEffect(() => {

    if (!studentUser) {
      navigate("/user/login");
      return;
    }

  }, []);

  // ================= HANDLE CHANGE =================
  const handleChange = (e) => {

    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

  };

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {

    e.preventDefault();

    // VALIDATION
    if (
      !form.current_password ||
      !form.new_password ||
      !form.confirm_password
    ) {
      return toast.error("All fields are required");
    }

    if (form.new_password.length < 6) {
      return toast.error(
        "New password must be at least 6 characters"
      );
    }

    if (form.new_password !== form.confirm_password) {
      return toast.error(
        "New password and confirm password do not match"
      );
    }

    try {

      setSaving(true);

      const res = await axios.put(
        "http://127.0.0.1:8000/api/user/change_password/",
        {
          student_id: studentUser.student_id,
          current_password: form.current_password,
          new_password: form.new_password,
        }
      );

      // SUCCESS
      toast.success(
        res.data.message || "Password changed successfully"
      );

      // CLEAR FORM
      setForm({
        current_password: "",
        new_password: "",
        confirm_password: "",
      });

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
        "Failed to change password"
      );

    } finally {

      setSaving(false);

    }

  };

  return (

    <div
      className="py-4"
      style={{ background: "#f5f7ff", minHeight: "100vh" }}
    >

      <div className="container">

        {/* HEADER */}
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">

          <div>

            <h3 className="mb-1 fw-bold d-flex align-items-center gap-2">

              <span
                className="rounded-circle d-flex align-items-center justify-content-center"
                style={{
                  width: "45px",
                  height: "45px",
                  background: "#e0e7ff"
                }}
              >

                <i className="fa-solid fa-lock text-primary"></i>

              </span>

              Change Password

            </h3>

            <p className="text-muted">
              Update your account password
            </p>

          </div>

          <p className="mt-3 fw-bold">
            Welcome{" "}
            {studentUser?.full_name || "Student"}
          </p>

        </div>

        {/* CARD */}
        <div className="row justify-content-center">

          <div className="col-md-6">

            <div className="card shadow-sm border-0 rounded-4">

              <div className="card-body p-4">

                <form onSubmit={handleSubmit}>

                  {/* CURRENT PASSWORD */}
                  <div className="mb-3">

                    <label className="form-label">
                      Current Password
                    </label>

                    <input
                      type="password"
                      name="current_password"
                      value={form.current_password}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Enter current password"
                    />

                  </div>

                  {/* NEW PASSWORD */}
                  <div className="mb-3">

                    <label className="form-label">
                      New Password
                    </label>

                    <input
                      type="password"
                      name="new_password"
                      value={form.new_password}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Enter new password"
                    />

                  </div>

                  {/* CONFIRM PASSWORD */}
                  <div className="mb-3">

                    <label className="form-label">
                      Confirm Password
                    </label>

                    <input
                      type="password"
                      name="confirm_password"
                      value={form.confirm_password}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Confirm new password"
                    />

                  </div>

                  {/* BUTTON */}
                  <button
                    type="submit"
                    disabled={saving}
                    className={`btn w-100 ${
                      saving
                        ? "btn-secondary"
                        : "btn-primary"
                    }`}
                  >

                    {
                      saving
                        ? "Updating..."
                        : "Change Password"
                    }

                  </button>

                </form>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

};

export default StudentChangePassword;