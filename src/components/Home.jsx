import { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setEmployees(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div
      className="p-4"
      style={{
        minHeight: "100vh",
        width: "100vw", // 🟢 full window width
        background: "linear-gradient(135deg, #FAF3E0, #E4C1F9)", // soft pastel gradient
        overflowX: "auto",
      }}
    >
      <h2
        className="text-center mb-4 fw-bold"
        style={{ color: "#333", fontSize: "2rem" }}
      >
        👩‍💼 Employee Dashboard
      </h2>

      <div
        className="shadow-lg rounded-4 p-3"
        style={{
          backgroundColor: "white",
          width: "95%",
          margin: "auto",
        }}
      >
        <div className="table-responsive">
          <table className="table table-bordered table-hover mb-0">
            <thead
              style={{
                backgroundColor: "#FFD6A5",
                color: "#333",
                fontWeight: "bold",
              }}
            >
              <tr>
                <th style={{ width: "10%" }}>ID</th>
                <th style={{ width: "40%" }}>Name</th>
                <th style={{ width: "50%" }}>Email</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Home;
