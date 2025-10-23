import React from "react";
import ArtisanCarte from "./artisancartes";
import avatar from "../../assets/images/favicon-32.png"; // image favicon
import "../artisancartes/artisancartes.css";
import Header from "../navbar/header";
import Footer from "../navbar/footer";

export default function MondeDesFleurs() {
  return (

    <div className="page-wrapper">
      <header className="header">
        <div className="header-logo">
          <span className="logo-main">Trouve ton artisan !</span>
          <span className="logo-sub">Avec la Région Auvergne-Rhône-Alpes</span>
        </div>
        <nav className="header-nav">
          <a href="/">Bâtiment</a>
          <a href="/">Services</a>
          <a href="/">Fabrication</a>
          <a href="/">Alimentation</a>
        </nav>
        <div className="header-search">
          <input type="text" placeholder="Rechercher" />
        </div>
      </header>

      <main className="carte-main"></main>

    <ArtisanCarte
      nom="Le Monde des Fleurs"
      note="3,8"
      specialite="Fleuriste"
      localisation="Annonay"
      lien="https://le-monde-des-fleurs-annonay.fr"
      
      avatar={require("../../assets/images/favicon-32.png")}
    />
    <footer className="footer">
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