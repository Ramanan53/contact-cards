import React from "react";
import UserForm from "../components/UserForm";
import "../styles/Page.css";

export default function AddContactPage() {
  return (
    <section className="page-content">
      <h2>Add New Contact</h2>
      <UserForm />
    </section>
  );
}
