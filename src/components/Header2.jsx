import React, { useState } from 'react';
//import logo from "../../public/logo.png"
import '../styles/Header2.css';

const Header2 = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      {/* Botón del menú (hamburguesa) a la izquierda */}
      <button
        className="hamburger-button"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        ☰
      </button>

      {/* Logo centrado */}
      <div className="logo">
        <img src="logo.png" alt="Logo del restaurante" className="logoimg" />
      </div>

      {/* Enlaces a redes sociales a la derecha */}
      <div className="social-links">
        <a
          href="https://instagram.com/turestaurante"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <i className="fab fa-instagram"></i>
        </a>
        <a
          href="https://tiktok.com/@turestaurante"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="TikTok"
        >
          <i className="fab fa-tiktok"></i>
        </a>
      </div>

      {/* Menú desplegable */}
      {isMenuOpen && (
        <nav className="nav-menu">
          <a href="#breakfast" onClick={() => setIsMenuOpen(false)}>
            Desayunos
          </a>
          <a href="#main" onClick={() => setIsMenuOpen(false)}>
            Platos Principales
          </a>
          <a href="#salads" onClick={() => setIsMenuOpen(false)}>
            Ensaladas
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header2;
