/* import React from 'react';
import '../styles/Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <img src="/logo.png" alt="Logo del Restaurante" />
      </div>
      <div className="social-media">
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
      </div>
    </header>
  );
};

export default Header; */


import React, { useState } from 'react';
import '../styles/Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="logo">
        <h1>CERINOS</h1>
      </div>
      <button className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        ☰
      </button>
      {isMenuOpen && (
        <nav className="nav-menu">
          <a href="#breakfast">Desayunos</a>
          <a href="#main">Platos Principales</a>
          <a href="#salads">Ensaladas</a>
        </nav>
      )}
    </header>
  );
};

export default Header;
