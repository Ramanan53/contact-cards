import React from "react";
import "../styles/Layout.css";

export default function Header({ setPage }) {
  return (
    <nav className="navbar">
      <div className="logo">📇 ContactPro</div>
      <ul className="nav-links">
        <li onClick={() => setPage("home")}>Home</li>
        <li onClick={() => setPage("add")}>Add Contact</li>
        <li onClick={() => setPage("view")}>View Contacts</li>
        <li onClick={() => setPage("about")}>About</li>
      </ul>
    </nav>
  );
}
