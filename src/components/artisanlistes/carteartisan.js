import React from "react";
import { Link } from "react-router-dom";
import avatar from "../../assets/images/favicon-32.png";

export default function CarteArtisan({ artisan }) {
  return (
    <Link to={artisan.url} className="artisan-carte-link" style={{ textDecoration: "none", color: "inherit" }}>
      <div className="artisan-carte">
        <div className="artisan-carte-header">
          <img src={avatar} alt="" className="artisan-avatar" />
          <span className="artisan-nom">{artisan.nom}</span>
        </div>
        <div className="artisan-note">
          <span>{artisan.note ?? "4,5"}</span>
          <span className="star" style={{ color: "#ffd600", marginLeft: 4, marginRight: 2 }}>★</span>
        </div>
        <div className="artisan-metier">{artisan.metier} à {artisan.ville}</div>
      </div>
    </Link>
  );
}