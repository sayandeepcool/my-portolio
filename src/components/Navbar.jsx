import React, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const handleLinkClick = () => setOpen(false);

  return (
    <header>
      <nav className="navbar">
        <div className="logo">
          <i className="fas fa-code"></i>
          <span>Sayandeep Roy</span>
        </div>

        <ul className={`nav-links ${open ? "active" : ""}`}>
          {["hero", "about", "skills", "projects", "contact"].map((id) => (
            <li key={id}>
              <a href={`#${id}`} onClick={handleLinkClick}>
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            </li>
          ))}
        </ul>

        <div
          className={`hamburger ${open ? "active" : ""}`}
          onClick={() => setOpen((o) => !o)}
          role="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;