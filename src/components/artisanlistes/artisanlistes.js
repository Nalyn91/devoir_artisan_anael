import React from "react"; 
import "./artisanlistes.css";
import CarteArtisan from "./carteartisan"; 
import Header from "../navbar/header";
import Footer from "../navbar/footer";
import "../navbar/navbar.css";
import { useEffect, useState } from 'react';

function ArtisanListes() {
  const staticArtisans = [

  { id: 1, nom: "Boucherie Dumont", metier: "Boucher", ville: "Lyon", url: "/artisans/dumont" },
  { id: 2, nom: "Au pain Chaud", metier: "Boulanger", ville: "Montélimar", url: "/artisans/aupainchaud" },
  { id: 3, nom: "Chocolaterie Labbé", metier: "Chocolatier", ville: "Lyon", url: "/artisans/chocolaterielabbe" },
  { id: 4, nom: "Traiteur Truchon", metier: "Traiteur", ville: "Lyon", url: "/artisans/truchon" },
  { id: 5, nom: "Orville Salmons", metier: "Chauffagiste", ville: "Evian", url: "/artisans/salmons" },
  { id: 6, nom: "Mont Blanc Electricité", metier: "Electricien", ville: "Chamonix", url: "/artisans/montblanc" },
  { id: 7, nom: "Boutot & Fils", metier: "Menuisier", ville: "Bourg en Bresse", url: "/artisans/boutot" },
  { id: 8, nom: "Vallis Bellemare", metier: "Plombier", ville: "Vienne", url: "/artisans/bellemare" },
  { id: 9, nom: "Claude Quinn", metier: "Bijoutier", ville: "Aix les Bains", url: "/artisans/quinn" },
  { id: 10, nom: "Amitee Lecuyer", metier: "Couturier", ville: "Annecy", url: "/artisans/lecuyer" },
  { id: 11, nom: "Ernest Carignan", metier: "Ferronier", ville: "Le Puy en Velay", url: "/artisans/carignan" },
  { id: 12, nom: "Royden Charbonneau", metier: "Coiffeur", ville: "Saint-Priest", url: "/artisans/charbonneau" },
  { id: 13, nom: "Leala Dennis", metier: "Coiffeur", ville: "Chambéry", url: "/artisans/dennis" },
  { id: 14, nom: "C'est Sup'Hair", metier: "Coiffeur", ville: "Romans sur Isère", url: "/artisans/suphair" },
  { id: 15, nom: "Le monde des fleurs", metier: "Fleuriste", ville: "Annonay", url:"/artisans/mondefleurs"},
  { id: 16, nom: "Valérie Laderoute", metier: "Toiletteur", ville: "Valence", url: "/artisans/laderoute" },
  { id: 17, nom: "CM Graphisme", metier: "Webdesign", ville: "Valence", url: "/artisans/graphisme" } 
];

const [artisans, setArtisans] = useState(staticArtisans);
  useEffect(() => {
    fetch('http://localhost:3001/api/artisans')
       .then(response => {
    if (!response.ok) {
      throw new Error("Erreur réseau");
    }
    return response.json();
  })
  .then(data => setArtisans(data))
  .catch(err => console.error("Erreur API artisans :", err));
  }, []);

  return (
    <div className="liste-artisans">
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

      <main className="liste-main">
        <div className="cartes-artisans">
          {artisans.map((artisan) => (
            <CarteArtisan key={artisan.id} artisan={artisan} />
          ))}
        </div>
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
        <div className="liste-footer-links">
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
export default ArtisanListes;

