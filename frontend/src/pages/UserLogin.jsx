import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const UserLogin = () => {

  const [formData, setFormData] = useState({
  identifier: "",
  password: "",
});

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // ================= HANDLE CHANGE =================
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  // ================= LOGIN SUBMIT =================
  const handleSubmit = async (e) => {
  e.preventDefault();

  const { identifier, password } = formData;

  if (!identifier || !password) {
    return toast.error("Email or Student ID and password are required");
  }

  setLoading(true);

  try {
    const res = await axios.post(
      "http://127.0.0.1:8000/api/user/login/",
      {
        identifier,
        password,
      }
    );

    if (res.data.success) {
      toast.success(res.data.message || "Login successful");

      localStorage.setItem(
        "studentUser",
        JSON.stringify(res.data.user)
      );

      localStorage.setItem("role", "student");

      setFormData({
        identifier: "",
        password: "",
      });

      navigate("/user/dashboard");
    } else {
      toast.error(res.data.message);
    }
  } catch (err) {
    toast.error(
      err.response?.data?.message || "Invalid login credentials"
    );
  } finally {
    setLoading(false);
  }
};
  

  return (

    <div
      className="py-5"
      style={{
        background: "#f4f6ff",
        minHeight: "100vh"
      }}
    >

      <div className="container col-md-5">

        {/* HEADER */}
        <div className="text-center mb-4">

          <h3 className="fw-bold">
            🔐 User Login
          </h3>

          <p className="text-muted">
            Login to your account
          </p>

        </div>

        {/* CARD */}
        <div className="card border-0 shadow-sm rounded-4">

          <div className="card-body p-4">

            <form onSubmit={handleSubmit}>

              {/* EMAIL */}
              <div className="mb-3">

                <label className="form-label">
                  📧 Email
                </label>

                <input
                type="text"
                name="identifier"
               className="form-control"
                 placeholder="Enter Email or Student ID (STU0001)"
                 value={formData.identifier}
                onChange={handleChange}
                  />

              </div>

              {/* PASSWORD */}
              <div className="mb-3">

                <label className="form-label">
                  🔒 Password
                </label>

                <div className="input-group">

                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    name="password"
                    className="form-control"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                  />

                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                  >

                    {showPassword ? "🙈" : "👁"}

                  </button>

                </div>

              </div>

              {/* LOGIN BUTTON */}
              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={loading}
              >

                {
                  loading
                    ? "Logging in..."
                    : "Login"
                }

              </button>

              {/* SIGNUP */}
              <p className="text-center mt-3 mb-0">

                Don't have an account?{" "}

                <span
                  style={{
                    cursor: "pointer",
                    color: "#0d6efd",
                    fontWeight: "600",
                  }}
                  onClick={() =>
                    navigate("/user/signup")
                  }
                >

                  Signup

                </span>

              </p>

            </form>

          </div>

        </div>

      </div>

    </div>

  );

};

export default UserLogin;