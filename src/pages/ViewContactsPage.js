import React, { useEffect, useState } from "react";
import ContactCard from "../components/ContactCard";
import "../styles/Page.css";

export default function ViewContactsPage() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("contact-users");
    if (stored) {
      setContacts(JSON.parse(stored));
    }
  }, []);

  return (
    <section className="page-content">
      <h2>All Contacts</h2>
      <div className="card-grid">
        {contacts.length === 0 ? (
          <p>No contacts found.</p>
        ) : (
          contacts.map((user) => <ContactCard key={user.id} user={user} />)
        )}
      </div>
    </section>
  );
}
