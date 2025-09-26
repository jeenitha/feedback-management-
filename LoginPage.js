import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Use useNavigate instead of useHistory

function LoginPage({ setUserRole }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Employee");

  const navigate = useNavigate(); // Use useNavigate for navigation

  const handleLogin = (e) => {
    e.preventDefault();
    if (username && password) {
      setUserRole(role); // Set the user role based on selection
      navigate("/dashboard"); // Use navigate() instead of history.push()
    } else {
      alert("Please fill in both fields!");
    }
  };

  return (
    <div className="login-page">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div>
          <label>
            <input
              type="radio"
              value="Manager"
              checked={role === "Manager"}
              onChange={() => setRole("Manager")}
            />
            Manager
          </label>
          <label>
            <input
              type="radio"
              value="Employee"
              checked={role === "Employee"}
              onChange={() => setRole("Employee")}
            />
            Employee
          </label>
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default LoginPage;
