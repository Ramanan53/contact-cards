// src/components/UserList.js
import React, { useState, useEffect } from "react";
import UserForm from "./UserForm";
import ContactCard from "./ContactCard";
import "../styles/Layout.css";

export default function UserList() {
  const [users, setUsers] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const data = localStorage.getItem("contact-users");
    if (data) {
      setUsers(JSON.parse(data));
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("contact-users", JSON.stringify(users));
  }, [users]);

  const addUser = (user) => {
    setUsers((prev) => [...prev, { ...user, id: Date.now() }]);
  };

  return (
    <div className="page-content">
      <UserForm onAdd={addUser} />
      <div className="card-grid">
        {users.map((user) => (
          <ContactCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}
