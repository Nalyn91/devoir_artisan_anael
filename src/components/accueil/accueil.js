import React from "react";
import { Link } from "react-router-dom";
import "../accueil/accueil.css";
import Header from "../navbar/header";
import Footer from "../navbar/footer";

const artisans = [
  {
    nom: "Au pain chaud",
    note: 4.8,
    metier: "Boulanger à Montélimar"
  },
  {
    nom: "Chocolaterie Labbé",
    note: 4.9,
    metier: "Chocolatier à Lyon"
  },
  {
    nom: "Orville Salmons",
    note: 5,
    metier: "Chauffagiste à Evian"
  }
];

export default function Accueil() {
  return (
    <div className="accueil-page">
      <header className="header">
        <div className="header-logo">
          <div className="logo-title">
            <span className="logo-main">Trouve ton artisan !</span>
            <span className="logo-sub">Avec la Région Auvergne-Rhône-Alpes</span>
          </div>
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

      <main className="accueil-main">
       <section className="artisans-list">
  {artisans.map((a, i) => {
    // Détermine le chemin cible pour chaque artisan
    let to = "#";
    if (a.nom === "Au pain chaud") to = "/artisans/aupainchaud";
    if (a.nom === "Chocolaterie Labbé") to = "/artisans/chocolaterielabbe";
    if (a.nom === "Orville Salmons") to = "/artisans/salmons";

    // Le contenu de la carte
    const CardContent = (
      <>
        <h2 className="artisan-nom">{a.nom}</h2>
        <div className="artisan-note">
          <span className="star" role="img" aria-label="star">★</span>
          <span>{a.note}</span>
        </div>
        <div className="artisan-metier">{a.metier}</div>
        {i < artisans.length - 1 && <hr />}
      </>
    );

    // Utilise Link pour les artisans ayant une page dédiée, sinon un div simple
    return (to !== "#" ? (
      <Link
        key={i}
        className="artisan-card"
        to={to}
        style={{ textDecoration: "none", color: "inherit" }}
      >
        {CardContent}
      </Link>
    ) : (
      <div key={i} className="artisan-card">
        {CardContent}
      </div>
    ));
  })}
</section>
        <aside className="find-artisan-box">
          <h3>Comment trouver son artisan ?</h3>
          <ol>
            <li>Choisir la catégorie d’artisanat dans le menu.</li>
            <li>Choisir un artisan.</li>
            <li>Le contacter via le formulaire de contact.</li>
            <li>Une réponse sera apportée sous 48h.</li>
          </ol>
        </aside>
      </main>

    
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