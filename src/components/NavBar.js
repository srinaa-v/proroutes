import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav style={{ padding: "10px", background: "#333", color: "white" }}>
      <Link to="/" style={{ color: "white", margin: "0 10px" }}>Home</Link>
      <Link to="/dashboard" style={{ color: "white", margin: "0 10px" }}>Dashboard</Link>

      {user ? (
        <>
          <span style={{ margin: "0 10px" }}>Hello, {user.name}</span>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <span style={{ marginLeft: "10px" }}>Not logged in</span>
      )}
    </nav>
  );
}
