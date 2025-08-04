import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import AddContactPage from "./pages/AddContactPage";
import ViewContactsPage from "./pages/ViewContactsPage";
import AboutPage from "./pages/AboutPage";
import "./styles/App.css";

function App() {
  const [page, setPage] = useState("home");

  const renderPage = () => {
    switch (page) {
      case "home":
        return <HomePage />;
      case "add":
        return <AddContactPage />;
      case "view":
        return <ViewContactsPage />;
      case "about":
        return <AboutPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="app">
      <Header setPage={setPage} />
      <main>{renderPage()}</main>
      <Footer />
    </div>
  );
}

export default App;
