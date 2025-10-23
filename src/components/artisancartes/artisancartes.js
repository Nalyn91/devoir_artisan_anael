import React from "react";
import { Link } from "react-router-dom";
import "../artisancartes/artisancartes.css";
import Header from "../navbar/header";
import Footer from "../navbar/footer";
import "../navbar/navbar.css";
import star from '../../assets/images/star.png'; 

export default function ArtisanCarte({
  nom,
  note,
  specialite,
  localisation,
  lien,
  avatar
}) {
  return (
    <div className="fiche-artisan-page">
      <div className="fiche-artisan-bloc">
        {avatar && <img src={avatar} alt="" className="fiche-avatar" />}
        <div>
          <h1 className="fiche-nom">{nom}</h1>
          
          <div className="etoile-container">
            <img src={star} alt="star" className="etoile-image" />
            <div className="note-valeur">{note}</div> 
          </div>

          <div className="fiche-details">
            <div>
              <span className="fiche-label">Spécialité</span> {specialite}
            </div>
            <div>
              <span className="fiche-label">Localisation</span> {localisation}
            </div>
            {lien && (
              <div>
                <a href={lien} target="_blank" rel="noopener noreferrer">{lien}</a>
              </div>
            )}
          </div>
          <div style={{marginTop: '14px'}}>
            <a href="#" className="fiche-apropos">A propos</a>
          </div>
        </div>
      </div>
      <div className="fiche-contact-bloc">
        <form className="fiche-contact-form">
          <div className="fiche-contact-title">Contact</div>
          <input type="text" placeholder="Nom" />
          <input type="email" placeholder="Email" />
          <input type="text" placeholder="Objet" />
          <textarea placeholder="Message" />
          <button type="submit">Envoyer</button>
        </form>
      </div>
    </div>
  );
}