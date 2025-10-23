import React from "react";
import { useParams, Link } from "react-router-dom";

const artisans = [
  { id: 1, nom: "Boucherie Dumont", metier: "Boucher", ville: "Lyon", note: 4.5, description: "Spécialiste en viandes de qualité." },
  { id: 2, nom: "Au pain Chaud", metier: "Boulanger", ville: "Montélimar", note: 4.8, description: ""  },
  { id: 3, nom: "Chocolaterie Labbé", metier: "Chocolatier", ville: "Lyon", note: 4.9, description: "Spécialiste en viandes de qualité."},
  { id: 4, nom: "Traiteur Truchon", metier: "Traiteur", ville: "Lyon", note: 4.1, description: "Spécialiste en viandes de qualité." },
  { id: 5, nom: "Orville Salmons", metier: "Chauffagiste", ville: "Evian", note: 5, description: "Spécialiste en viandes de qualité." },
  { id: 6, nom: "Mont Blanc Electricité", metier: "Electricien", ville: "Chamonix", note: 4.5, description: "Spécialiste en viandes de qualité." },
  { id: 7, nom: "Boutot & Fils", metier: "Menuisier", ville: "Bourg en Bresse", note: 4.7, description: "Spécialiste en viandes de qualité." },
  { id: 8, nom: "Vallis Bellemare", metier: "Plombier", ville: "Vienne", note: 4, description: "Spécialiste en viandes de qualité." },
  { id: 9, nom: "Claude Quinn", metier: "Bijoutier", ville: "Aix les Bains", note: 4.2, description: "Spécialiste en viandes de qualité." },
  { id: 10, nom: "Amitee Lecuyer", metier: "Couturier", ville: "Annecy", note: 4.5, description: "Spécialiste en viandes de qualité." },
  { id: 11, nom: "Ernest Carignan", metier: "Ferronier", ville: "Le Puy en Velay", note: 5, description: "Spécialiste en viandes de qualité." },
  { id: 12, nom: "Royden Charbonneau", metier: "Coiffeur", ville: "Saint-Priest", note: 3.8, description: "Spécialiste en viandes de qualité." },
  { id: 13, nom: "Leala Dennis", metier: "Coiffeur", ville: "Chambéry", note: 3.8, description: "Spécialiste en viandes de qualité." },
  { id: 14, nom: "C'est Sup'Hair", metier: "Coiffeur", ville: "Romans sur Isère", note: 4.1, description: "Spécialiste en viandes de qualité." },
  { id: 15, nom: "Le monde des fleurs", metier: "Fleuriste", ville: "Annonay", note: 4.6, description: "Spécialiste en viandes de qualité." },
  { id: 16, nom: "Valérie Laderoute", metier: "Toiletteur", ville: "Valence", note: 4.5, description: "Spécialiste en viandes de qualité." },
  { id: 17, nom: "CM Graphisme", metier: "Webdesign", ville: "Valence", note: 4.4, description: "Spécialiste en viandes de qualité." },
  // ... autres artisans
];

export default function artisandetail() {
  const { id } = useParams();
  const artisan = artisans.find(a => a.id === Number(id));

  if (!artisan) return <div>Artisan introuvable</div>;

  return (
    <div className="artisan-detail">
      <Link to="/">← Retour à la liste</Link>
      <h2>{artisan.nom}</h2>
      <div>
        <strong>Spécialité :</strong> {artisan.metier}
      </div>
      <div>
        <strong>Localisation :</strong> {artisan.ville}
      </div>
      <div>
        <strong>Note :</strong> <span style={{ color: "#ffd600", fontSize: "1.2em" }}>★</span> {artisan.note}
      </div>
      <h3>À propos</h3>
      <p>{artisan.description}</p>
      <h3>Contact</h3>
      <form>
        <input type="text" placeholder="Nom" /><br />
        <input type="email" placeholder="Email" /><br />
        <input type="text" placeholder="Objet" /><br />
        <textarea placeholder="Message"></textarea><br />
        <button type="submit">Envoyer</button>
      </form>
    </div>
  );
}