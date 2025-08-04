import React from "react";
import "../styles/Card.css";

export default function ContactCard({ user }) {
  return (
    <div className="contact-card">
      <h3>{user.name}</h3>
      <p>📧 {user.email}</p>
      <p>📞 {user.phone}</p>
    </div>
  );
}
