import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AdminChangePassword = () => {

  const [username, setUsername] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (newPassword.length < 6) {
      return toast.error("Password must be at least 6 characters");
    }

    setLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/admin/change-password/",
        {
          username,
          current_password: currentPassword,
          new_password: newPassword,
          confirm_password: confirmPassword,
        }
      );

      if (res.data.success) {
        toast.success(res.data.message);

        setUsername("");
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      }

    } catch (err) {
      toast.error(err.response?.data?.message || "Error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-5" style={{ background: "#f4f6ff", minHeight: "100vh" }}>
      <div className="container col-md-6">

        {/* HEADER */}
        <div className="text-center mb-4">
          <h3 className="fw-bold">🔐 Change Password</h3>
          <p className="text-muted">Update your admin password securely</p>
        </div>

        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-body p-4">

            <form onSubmit={handleSubmit}>

              {/* USERNAME */}
              <div className="mb-3">
                <label className="form-label">👤 Username</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              {/* CURRENT PASSWORD */}
              <div className="mb-3">
                <label className="form-label">🔒 Enter Current Password</label>

                <div className="input-group">
                  <input
                    type={showCurrent ? "text" : "password"}
                    className="form-control"
                    placeholder="Enter current password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setShowCurrent(!showCurrent)}
                  >
                    {showCurrent ? "🙈" : "👁"}
                  </button>
                </div>
              </div>

              {/* NEW PASSWORD */}
              <div className="mb-1">
                <label className="form-label">🔑 Enter New Password</label>

                <div className="input-group">
                  <input
                    type={showNew ? "text" : "password"}
                    className="form-control"
                    placeholder="Enter new password (min 6 char)"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setShowNew(!showNew)}
                  >
                    {showNew ? "🙈" : "👁"}
                  </button>
                </div>

                <p className="text-muted small mt-1">
                  Use strong password with character, number & symbol
                </p>
              </div>

              {/* CONFIRM PASSWORD */}
              <div className="mb-3">
                <label className="form-label">🔁 Re-enter New Password</label>

                <div className="input-group">
                  <input
                    type={showConfirm ? "text" : "password"}
                    className="form-control"
                    placeholder="Re-enter new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setShowConfirm(!showConfirm)}
                  >
                    {showConfirm ? "🙈" : "👁"}
                  </button>
                </div>
              </div>

              {/* BUTTON */}
              <button className="btn btn-primary w-100 mb-2" disabled={loading}>
                {loading ? "Updating..." : "Update Password"}
              </button>

              {/* BACK */}
              <button
                type="button"
                className="btn btn-outline-dark w-100"
                onClick={() => navigate("/admin/dashboard")}
              >
                ⬅ Back to Dashboard
              </button>

            </form>

          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminChangePassword;