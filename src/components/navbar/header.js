import React from "react";
import { useState } from 'react';
import "../navbar/navbar.css"; // CSS du header

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="header">
      <div className="header-logo">
        <div className="logo-title">
          <span className="logo-main">Trouve ton artisan !</span>
          <span className="logo-sub">Avec la Région Auvergne-Rhône-Alpes</span>
        </div>
      </div>
       <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
         <span className="bar"></span>
         <span className="bar"></span>
         <span className="bar"></span>
      </button>
      <nav className="{header-nav ${menuOpen ? 'open' : ''}`}">
        <a href="/">Bâtiment</a>
        <a href="/">Services</a>
        <a href="/">Fabrication</a>
        <a href="/">Alimentation</a>
      </nav>
      <div className="header-search">
        <input type="text" placeholder="Rechercher" />
      </div>
    </header>
  );
}