import { Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import "./App.css";

function App() {
  return (
    <div className="app">

      {/* Navigation Bar */}
      <nav className="navbar">

        <h1 className="logo">HALLE WEB APP</h1>

        <div className="nav-links">

          <Link to="/">Home</Link>

          <Link to="/about">About</Link>

          <Link to="/contact">Contact</Link>

        </div>
      </nav>

      {/* Page Content */}
      <div className="content">

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Contact />} />

        </Routes>

      </div>

    </div>
  );
}

export default App;