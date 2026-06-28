import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const ManagesStudent = () => {

  const [students, setStudents] = useState([]);
  const [loadingList, setLoadingList] = useState(false);

  const navigate = useNavigate();

  const adminUser = localStorage.getItem("adminuser");

  // =========================
  // CHECK ADMIN LOGIN
  // =========================
  useEffect(() => {

    if (!adminUser) {
      navigate("/admin/login");
    } else {
      fetchStudents();
    }

  }, []);

  // =========================
  // FETCH STUDENTS
  // =========================
  const fetchStudents = async () => {

    try {

      setLoadingList(true);

      const res = await axios.get(
        "http://127.0.0.1:8000/api/admin/students/"
      );

      // API direct list return kar rahi hai
      setStudents(res.data);

    } catch (err) {

      console.log(err);

      toast.error("Failed to fetch students");

    } finally {

      setLoadingList(false);

    }

  };

  // =========================
  // BLOCK / ACTIVATE STUDENT
  // =========================
  const handleToggleStatus = async (student) => {

  const isCurrentlyActive = student.is_active;

  const url = isCurrentlyActive
    ? `http://127.0.0.1:8000/api/admin/block_student/${student.id}/`
    : `http://127.0.0.1:8000/api/admin/activate_student/${student.id}/`;

  try {

    await axios.post(url);

    toast.success(
      isCurrentlyActive
        ? "Student Blocked Successfully"
        : "Student Activated Successfully"
    );

    fetchStudents();

  } catch (err) {

    console.log(err);

    toast.error("Failed to update status");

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

          <div className="col-md-10 mx-auto">

            <div className="d-flex justify-content-between align-items-center mb-3">

              <div>

                <h4 className="fw-semibold mb-1">

                  <i className="fa-solid fa-users text-primary me-2"></i>

                  Manage Students

                </h4>

                <p className="text-muted small mb-0">

                  View all registered students, block and activate students.

                </p>

              </div>

              <button
                className="btn btn-outline-primary btn-sm"
                onClick={() => navigate("/admin/issued-books")}
              >

                <i className="fa-solid fa-book me-1"></i>

                Issued Books

              </button>

            </div>

            {/* CARD */}
            <div className="card border-0 shadow-sm rounded-4">

              <div className="card-body p-4">

                {loadingList ? (

                  <div className="text-center py-5">

                    <div className="spinner-border text-primary"></div>

                  </div>

                ) : students.length === 0 ? (

                  <div className="text-center py-4">

                    <p className="text-muted mb-0">

                      No registered students found.

                    </p>

                  </div>

                ) : (

                  <div className="table-responsive">

                    <table className="table table-hover align-middle">

                      <thead className="table-light">

                        <tr>

                          <th>#</th>
                          <th>Student ID</th>
                          <th>Student Name</th>
                          <th>Email</th>
                          <th>Mobile</th>
                          <th>Reg Date</th>
                          <th>Status</th>
                          <th className="text-center">
                            Action
                          </th>

                        </tr>

                      </thead>

                      <tbody>

                        {students.map((student, index) => (

                          <tr key={student.id}>

                            <td>{index + 1}</td>

                            <td>{student.student_id}</td>

                            <td>{student.full_name}</td>

                            <td>{student.email}</td>

                            <td>{student.mobile}</td>

                            <td>
                              {new Date(
                                student.created_at
                              ).toLocaleDateString()}
                            </td>

                            {/* STATUS */}
                            <td>
                         {student.is_active ? (
                        <span className="badge bg-success text-light">
                                 Active
                           </span>
                               ) : (
                              <span className="badge bg-secondary text-light">
                                  Inactive
                                   </span>
                                 )}
                                  </td>
                            {/* ACTION */}
                            <td className="text-center d-flex gap-2">

                                <button
                                 className={
                               student.is_active
                                ? "btn btn-sm btn-outline-danger"
                                 : "btn btn-sm btn-outline-success"
                                              }
                                onClick={() => handleToggleStatus(student)}
                                      >

                                {student.is_active
                                  ? "Block"
                                : "Activate"}

                                  </button>

                                  <button className="btn btn-sm btn-outline-success"

                                    onClick={()=>navigate(`/admin/students/${student.student_id}/history`)}>
                                       Details 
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

export default ManagesStudent;