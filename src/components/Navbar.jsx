import React, { useState } from 'react';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <button className="nav-toggle" onClick={() => setIsOpen(!isOpen)}>
        Menú
      </button>
      {isOpen && (
        <ul className="nav-links">
          <li><a href="#breakfast">Desayunos</a></li>
          <li><a href="#main">Platos Principales</a></li>
          <li><a href="#salads">Ensaladas</a></li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
