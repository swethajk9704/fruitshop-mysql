import { Link, Outlet } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

const Layout = () => {
  return (
    <div>
      <nav
        className="navbar navbar-expand-lg navbar-dark shadow-sm sticky-top"
        style={{
          background: "linear-gradient(90deg, #4CAF50, #2E8B57)", 
        }}
      >
        <div className="container-fluid px-4">
          <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
            <i className="bi bi-cup-straw me-2 fs-4"></i>
            FRESHLY YOURS - FRUITS & JUICES
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-lg-center">
              {[
                { to: "/", icon: "bi-house-door", label: "Home" },
                { to: "/product", icon: "bi-box-seam", label: "Product" },
                { to: "/service", icon: "bi-gear-wide-connected", label: "Service" },
                { to: "/form", icon: "bi-journal-text", label: "Form" },
                { to: "/login", icon: "bi-box-arrow-in-right", label: "Login" },
              ].map((item, i) => (
                <li className="nav-item mx-1" key={i}>
                  <Link
                    className="nav-link"
                    to={item.to}
                    style={{
                      transition: "0.3s",
                    }}
                  >
                    <i className={`bi ${item.icon} me-2`}></i>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="nav-item ms-lg-3">
                <form className="d-flex" role="search">
                  <input
                    className="form-control form-control-sm me-2 border-light"
                    type="search"
                    placeholder="Search"
                    aria-label="Search"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.2)",
                      color: "white",
                    }}
                  />
                  <button
                    className="btn btn-outline-light btn-sm"
                    type="submit"
                  >
                    <i className="bi bi-search"></i>
                  </button>
                </form>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div style={{ marginTop: "20px" }}></div>

      <Outlet />
    </div>
  );
};

export default Layout;
