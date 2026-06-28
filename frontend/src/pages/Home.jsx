import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ background: "var(--bs-body-bg)", minHeight: "100vh" }}>

      {/* ── HERO ── */}
      <div className="text-center py-5 px-3 border-bottom">
        <span className="badge bg-primary-subtle text-primary rounded-pill mb-3 px-3 py-2">
          <i className="ti ti-books me-1"></i> Library Management System
        </span>
        <h1 className="fw-semibold display-5 mb-3">
          Your campus library,{" "}
          <span className="text-primary">always open.</span>
        </h1>
        <p className="text-muted mx-auto mb-4" style={{ maxWidth: 480 }}>
          Browse books, track issued copies, and manage your reading history —
          all in one place for students and administrators.
        </p>
        <div className="d-flex gap-2 justify-content-center flex-wrap">
          <Link to="/user/signup" className="btn btn-primary">
            <i className="fa-solid fa-user-plus me-2"></i>Get started
          </Link>
          <Link to="/user/login" className="btn btn-outline-secondary">
            <i className="fa-solid fa-user me-2"></i>Student login
          </Link>
          <Link to="/admin/login" className="btn btn-outline-secondary">
            <i className="fa-solid fa-shield-halved me-2"></i>Admin login
          </Link>
        </div>
      </div>

      {/* ── STATS ── */}
      <div className="row g-0 border-bottom text-center">
        {[
          { num: "500+", label: "Books available" },
          { num: "1,200+", label: "Students enrolled" },
          { num: "50+", label: "Categories" },
        ].map((s, i) => (
          <div key={i} className="col-4 py-4 border-end">
            <div className="fs-4 fw-semibold">{s.num}</div>
            <div className="text-muted small">{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── FEATURES ── */}
      <div className="container py-4">
        <p className="text-uppercase text-muted small fw-semibold mb-3 ls-wide">
          What you can do
        </p>
        <div className="row g-3">
          {[
            { icon: "fa-book", color: "primary", title: "Browse books", desc: "Search by title, author, or category." },
            { icon: "fa-circle-check", color: "success", title: "Track issued books", desc: "See all currently issued books at a glance." },
            { icon: "fa-clock-rotate-left", color: "warning", title: "View history", desc: "Full record of issues, returns, and fines." },
            { icon: "fa-shield-halved", color: "danger", title: "Admin controls", desc: "Manage students, books, and issue records." },
          ].map((f, i) => (
            <div key={i} className="col-6 col-md-3">
              <div className="card h-100 border shadow-none rounded-4 p-3">
                <div className={`text-${f.color} fs-4 mb-2`}>
                  <i className={`fa-solid ${f.icon}`}></i>
                </div>
                <h6 className="fw-semibold mb-1">{f.title}</h6>
                <p className="text-muted small mb-0">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── PORTALS ── */}
      <div className="container py-2 pb-4">
        <p className="text-uppercase text-muted small fw-semibold mb-3">
          Choose your portal
        </p>
        <div className="row g-3">
          <div className="col-md-6">
            <Link to="/user/login" className="text-decoration-none">
              <div className="card border rounded-4 p-4 h-100 shadow-none">
                <i className="fa-solid fa-user-circle text-primary fs-3 mb-3"></i>
                <h5 className="fw-semibold">Student portal</h5>
                <p className="text-muted small">Browse books, check your issued history, and manage your profile.</p>
                <span className="text-primary small">Login or sign up →</span>
              </div>
            </Link>
          </div>
          <div className="col-md-6">
            <Link to="/admin/login" className="text-decoration-none">
              <div className="card border rounded-4 p-4 h-100 shadow-none">
                <i className="fa-solid fa-shield-halved text-warning fs-3 mb-3"></i>
                <h5 className="fw-semibold">Admin portal</h5>
                <p className="text-muted small">Issue books, manage the catalog, block students, and view all records.</p>
                <span className="text-primary small">Admin login →</span>
              </div>
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Home;