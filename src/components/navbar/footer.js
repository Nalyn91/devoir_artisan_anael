import React from "react";
import { useState } from 'react';
import "../navbar/navbar.css"; // mets ici le CSS du footer

export default function Footer() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <span className="logo-main">Trouve ton artisan !</span>
          <span className="logo-sub">Auvergne-Rhône-Alpes</span>
        </div>
        <div className="footer-address">
          101 cours Charlemagne<br/>
          CS 20033<br/>
          69269 LYON CEDEX 02<br/>
          France<br/>
          +33 (0)4 26 73 40 00
        </div>
      </div>
      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
         <span className="bar"></span>
         <span className="bar"></span>
         <span className="bar"></span>
      </button>
      <div className="{footer-link ${menuOpen ? 'open' : ''}`}">
        <a href="/">Mentions Légales</a>
        <a href="/">Données Personnelles</a>
        <a href="/">Accessibilité</a>
        <a href="/">Marchés Publics</a>
        <a href="/">Cookies</a>
        <a href="/">Presse</a>
        <a href="/">Contacts</a>
      </div>
    </footer>
  );
}