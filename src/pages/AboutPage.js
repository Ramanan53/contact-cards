import React from "react";
import "../styles/Page.css";

export default function AboutPage() {
  return (
    <section className="page-content">
      <h2>About ContactPro</h2>
      <p>
        This SPA was built using React and JavaScript for internship submission.
      </p>
      <p>All contact data is saved in localStorage for persistence.</p>
    </section>
  );
}
