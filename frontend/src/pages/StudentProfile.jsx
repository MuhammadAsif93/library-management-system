import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function StudentProfile() {

  const [profile, setProfile] = useState({
    student_id: "",
    full_name: "",
    email: "",
    mobile: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const studentUser = JSON.parse(localStorage.getItem("studentUser"));

  // FIRST LOAD — auth check + fetch
  useEffect(() => {
    if (!studentUser) {
      navigate("/user/login");
      return;
    }

    // useEffect ke andar fetchProfile fix:
const fetchProfile = async () => {
  try {
    setLoading(true);

    // Safety check — agar student_id nahi hai localStorage mein
    if (!studentUser?.student_id) {
      toast.error("Session expired. Please login again.");
      navigate("/user/login");
      return;
    }

    const response = await axios.get("http://127.0.0.1:8000/api/user/profile/", {
      params: { student_id: studentUser.student_id }
    });

    // response.data mein directly fields hain (serializer flat return karta hai)
    setProfile({
      student_id: response.data.student_id,
      full_name:  response.data.full_name,
      email:      response.data.email,
      mobile:     response.data.mobile,
    });

  } catch (error) {
    console.log("ERROR:", error);
    console.log("RESPONSE:", error.response);
    toast.error(error.response?.data?.message || "Failed to fetch profile");
  } finally {
    setLoading(false);
  }
};
    console.log(studentUser);

    // BUG FIX 1: fetchBooks() → fetchProfile()
    fetchProfile();

  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prevProfile) => ({
      ...prevProfile,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      // BUG FIX 2: axious → axios (typo)
      // BUG FIX 5: mubile → mobile
      await axios.put("http://127.0.0.1:8000/api/user/profile/", {
        student_id: profile.student_id,
        full_name: profile.full_name,
        mobile: profile.mobile,
      });

      toast.success("Profile updated successfully");

      // BUG FIX 10: localStorage update missing tha
      const updatedUser = { ...studentUser, full_name: profile.full_name };
      localStorage.setItem("studentUser", JSON.stringify(updatedUser));

    } catch (err) {
      toast.error("Failed to update profile");
    } finally {
      setSaving(false);
    }
    console.log(studentUser);
  };

  // BUG FIX 6: return missing tha — spinner kabhi nahi dikhta tha
  if (loading) {
    return (
      // BUG FIX 8: jusrtify-content- center → justify-content-center
      <div className="d-flex justify-content-center align-items-center" style={{ height: "80vh" }}>
        <div className="spinner-border text-primary" role="status"></div>
        <span className="visually-hidden">Loading..</span>
      </div>
    );
  }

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
                <i className="fa-solid fa-user-graduate text-primary"></i>
              </span>
              My Profile
            </h3>
            <p className="text-muted">
              View and update your profile information.
            </p>
          </div>
          <p className="mt-3 fw-bold">
            Welcome {studentUser?.name || studentUser?.full_name || "Student"}
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-7">
            <div className="card shadow-sm rounded-4">
              <div className="card-body p-4">
                <form onSubmit={handleSubmit}>

                  <div className="mb-3">
                    <label htmlFor="student_id" className="form-label">Student ID</label>
                    <input
                      type="text"
                      name="student_id"
                      value={profile.student_id}
                      readOnly
                      // BUG FIX 7: bg-ligth → bg-light
                      className="form-control bg-light"
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="full_name" className="form-label">Full Name</label>
                    <input
                      type="text"
                      // BUG FIX 3: name="full_Name" → name="full_name"
                      name="full_name"
                      // BUG FIX 4: profile.student_name → profile.full_name
                      value={profile.full_name}
                      onChange={handleChange}
                      className="form-control"
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                      type="text"
                      name="email"
                      value={profile.email}
                      readOnly
                      className="form-control"
                    />
                  </div>

                  <div className="mb-3">
                    {/* BUG FIX 11: "Mubile No" → "Mobile No" */}
                    <label htmlFor="mobile" className="form-label">Mobile No</label>
                    <input
                      type="text"
                      // BUG FIX 5: name="mubile" → name="mobile"
                      name="mobile"
                      value={profile.mobile}
                      onChange={handleChange}
                      className="form-control"
                    />
                  </div>

                  {/* BUG FIX 9: btn-secondarey → btn-secondary */}
                  <button
                    type="submit"
                    disabled={saving}
                    className={`btn ${saving ? "btn-secondary" : "btn-primary"} w-100`}
                  >
                    {saving ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Saving...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-save me-2"></i>
                        Save Changes
                      </>
                    )}
                  </button>

                </form>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default StudentProfile;