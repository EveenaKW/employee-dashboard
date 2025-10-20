import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg"
      style={{
  backgroundColor: "#C9E4DE",
  boxShadow: "0 2px 8px rgba(243, 16, 16, 0.1)",
  width: "100vw", // ensure full width
    }}
    >
      <div className="container-fluid">
        <Link
          to="/"
          className="navbar-brand fw-bold"
          style={{ color: "#3B3B3B", fontSize: "1.4rem" }}
        >
           Employee Dashboard
        </Link>
        <div className="d-flex">
          <Link
            to="/"
            className="btn me-2"
            style={{
              backgroundColor: "#FFE5D9",
              color: "#3B3B3B",
              border: "none",
            }}
          >
            Home
          </Link>
          <Link
            to="/employee-form"
            className="btn"
            style={{
              backgroundColor: "#FFD6A5",
              color: "#3B3B3B",
              border: "none",
            }}
          >
            Employee Form
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
