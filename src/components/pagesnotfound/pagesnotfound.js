import React from "react";
import "../pagesnotfound/pagesnotfound.css";

export default function pagesnotfound() {
  return (
    <div className="pagesnotfound-container">
      <header className="pagesnotfound-header">
        <div className="pagesnotfound-logo">
          <span className="logo-main">Trouve ton artisan !</span>
          <span className="logo-sub">Avec la Région Auvergne-Rhône-Alpes</span>
        </div>
        <nav className="pagesnotfound-nav">
          <a href="/">Bâtiment</a>
          <a href="/">Services</a>
          <a href="/">Fabrication</a>
          <a href="/">Alimentation</a>
        </nav>
        <div className="pagesnotfound-search">
          <input type="text" placeholder="Rechercher" />
        </div>
      </header>

      <main className="pagesnotfound-main">
        <div className="pagesnotfound-errorbox">
          <div className="pagesnotfound-big">404</div>
          <div className="pagesnotfound-notfound">Not Found</div>
          <div className="pagesnotfound-msg">
            The resource requested could not be found on this server!
          </div>
        </div>
      </main>

      <footer className="pagesnotfound-footer">
        <div className="footer-content">
          <div className="footer-logo">
            <span className="logo-main">Trouve ton artisan !</span>
            <span className="logo-sub">Auvergne-Rhône-Alpes</span>
          </div>
          <div className="footer-address">
            101 cours Charlemagne<br />
            CS 20033<br />
            69269 LYON CEDEX 02<br />
            France<br />
            +33 (0)4 26 73 40 00
          </div>
        </div>
        <div className="footer-links">
          <a href="/">Mentions Légales</a>
          <a href="/">Données Personnelles</a>
          <a href="/">Accessibilité</a>
          <a href="/">Marchés Publics</a>
          <a href="/">Cookies</a>
          <a href="/">Presse</a>
          <a href="/">Contacts</a>
        </div>
      </footer>
    </div>
  );
}