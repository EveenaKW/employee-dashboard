import { useState } from "react";

function EmployeeForm() {
  const [formData, setFormData] = useState({
    name: "",
    designation: "",
    location: "",
    salary: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // ❌ No API post — just show locally
    console.log("Captured employee data:", formData);
    alert("✅ Employee data captured successfully (not posted)!");
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        width: "100vw",
        background: "linear-gradient(135deg, #E4C1F9, #C9E4DE)",
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="p-5 rounded shadow-lg"
        style={{
          width: "100%",
          maxWidth: "650px",
          backgroundColor: "#fff",
          border: "2px solid #FEECE9",
        }}
      >
        <h3
          className="text-center mb-4 fw-bold"
          style={{ color: "#4B4B4B", fontSize: "1.8rem" }}
        >
          📝 Employee Form
        </h3>

        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Designation</label>
          <input
            type="text"
            className="form-control"
            name="designation"
            value={formData.designation}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Location</label>
          <input
            type="text"
            className="form-control"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Salary</label>
          <input
            type="number"
            className="form-control"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            required
          />
        </div>

        <button
          type="submit"
          className="btn w-100 mt-2"
          style={{
            backgroundColor: "#FFAFCC",
            color: "#333",
            border: "none",
            fontWeight: "600",
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default EmployeeForm;
