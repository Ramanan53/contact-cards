import React, { useState } from "react";
import "../styles/Form.css";

export default function UserForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newContact = { ...form, id: Date.now() };
    const existing = JSON.parse(localStorage.getItem("contact-users")) || [];
    localStorage.setItem(
      "contact-users",
      JSON.stringify([...existing, newContact])
    );
    setForm({ name: "", email: "", phone: "" });
    alert("Contact saved!");
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Full Name"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        name="email"
        type="email"
        placeholder="Email Address"
        value={form.email}
        onChange={handleChange}
        required
      />
      <input
        name="phone"
        placeholder="Phone Number"
        value={form.phone}
        onChange={handleChange}
      />
      <button type="submit">Add Contact</button>
    </form>
  );
}
