import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const UserSignup = () => {
  const [formData, setFormData] = useState({
    full_name: "",
    mobile: "",
    email: "",
    password: "",
    confirm_password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // ================= HANDLE CHANGE =================
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    const { full_name, mobile, email, password, confirm_password } = formData;

    if (!full_name || !mobile || !email || !password || !confirm_password) {
      return toast.error("All fields are required");
    }

    if (password.length < 6) {
      return toast.error("Password must be at least 6 characters");
    }

    if (password !== confirm_password) {
      return toast.error("Passwords do not match");
    }

    setLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/user/signup/",
        formData
      );

      if (res.data.success) {
        const studentId = res.data.user.student_id;

        toast.success(
          `${res.data.message} 🎉 Your ID is: ${studentId}`
                );

      setFormData({
    full_name: "",
    mobile: "",
    email: "",
    password: "",
    confirm_password: "",
  });

  navigate("/user/login");
} else {
        toast.error(res.data.message);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="py-5"
      style={{ background: "#f4f6ff", minHeight: "100vh" }}
    >
      <div className="container col-md-6">

        {/* HEADER */}
        <div className="text-center mb-4">
          <h3 className="fw-bold"> User Signup</h3>
          <p className="text-muted">Create your account here.</p>
        </div>

        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-body p-4">

            <form onSubmit={handleSubmit}>

              {/* FULL NAME */}
              <div className="mb-3">
                <label className="form-label"> Full Name</label>
                <input
                  type="text"
                  name="full_name"
                  className="form-control"
                  placeholder="Enter full name"
                  value={formData.full_name}
                  onChange={handleChange}
                />
              </div>

              {/* MOBILE */}
              <div className="mb-3">
                <label className="form-label"> Mobile</label>
                <input
                  type="text"
                  name="mobile"
                  className="form-control"
                  placeholder="Enter mobile number"
                  value={formData.mobile}
                  onChange={handleChange}
                />
              </div>

              {/* EMAIL */}
              <div className="mb-3">
                <label className="form-label"> Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              {/* PASSWORD */}
              <div className="mb-2">
                <label className="form-label"> Password</label>

                <div className="input-group">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    className="form-control"
                    placeholder="Enter password (min 6 chars)"
                    value={formData.password}
                    onChange={handleChange}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "🙈" : "👁"}
                  </button>
                </div>

                <small className="text-muted">
                  Use strong password with letters, numbers & symbols
                </small>
              </div>

              {/* CONFIRM PASSWORD */}
              <div className="mb-3">
                <label className="form-label"> Confirm Password</label>

                <div className="input-group">
                  <input
                    type={showConfirm ? "text" : "password"}
                    name="confirm_password"
                    className="form-control"
                    placeholder="Re-enter password"
                    value={formData.confirm_password}
                    onChange={handleChange}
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

              {/* SUBMIT */}
              <button className="btn btn-primary w-100" disabled={loading}>
                {loading ? "Creating account..." : "Create Account"}
              </button>

              {/* LOGIN */}
              <p className="text-center mt-3 mb-0">
                Already have account?{" "}
                <span
                  style={{ cursor: "pointer", color: "#0d6efd" }}
                  onClick={() => navigate("/user/login")}
                >
                  Login
                </span>
              </p>

            </form>

          </div>
        </div>

      </div>
    </div>
  );
};

export default UserSignup;