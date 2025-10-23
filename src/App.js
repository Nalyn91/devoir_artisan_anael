import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Accueil from "./components/accueil/accueil";
import ArtisanCarte from "./components/artisancartes/artisancartes";
import Pagesnotfound from "./components/pagesnotfound/pagesnotfound";
import ArtisanListes from "./components/artisanlistes/artisanlistes";
import AuPainChaud from "./components/artisancartes/aupainchaud";
import ChocolaterieLabbe from "./components/artisancartes/chocolaterielabbe";
import OrvilleSalmons from "./components/artisancartes/salmons"
import ValerieLaderoute from "./components/artisancartes/laderoute"
import AmiteeLecuyer from "./components/artisancartes/lecuyer"
import CMGraphisme from "./components/artisancartes/graphisme"
import ClaudeQuinn from "./components/artisancartes/quinn"
import MontBlanc from "./components/artisancartes/montblanc"
import LealaDennis from "./components/artisancartes/dennis"
import Dumont from "./components/artisancartes/dumont"
import VallisBellemare from "./components/artisancartes/bellemare"
import BoutotFils from "./components/artisancartes/boutot"
import ErnestCarignan from "./components/artisancartes/carignan"
import RoydenCharbonneau from "./components/artisancartes/charbonneau"
import MondeDesFleurs from "./components/artisancartes/mondefleurs"
import SupHair from "./components/artisancartes/suphair"
import Truchon from "./components/artisancartes/truchon"
import "./components/navbar/navbar.css";

// ... autres imports

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="*" element={<Pagesnotfound />} />
        <Route path="/artisans" element={<ArtisanListes />} />
        <Route path="/artisans/aupainchaud" element={<AuPainChaud />} />
        <Route path="/artisans/chocolaterielabbe" element={<ChocolaterieLabbe />} />
        <Route path="/artisans/salmons" element={<OrvilleSalmons />} />
        <Route path="/artisans/dennis" element={<LealaDennis />} />
        <Route path="/artisans/dumont" element={<Dumont />} />
        <Route path="/artisans/graphisme" element={<CMGraphisme />} />
        <Route path="/artisans/quinn" element={<ClaudeQuinn />} />
        <Route path="/artisans/montblanc" element={<MontBlanc />} />
        <Route path="/artisans/laderoute" element={<ValerieLaderoute />} />
        <Route path="/artisans/lecuyer" element={<AmiteeLecuyer />} />
        <Route path="/artisans/mondefleurs" element={<MondeDesFleurs />} />
        <Route path="/artisans/suphair" element={<SupHair />} />
        <Route path="/artisans/truchon" element={<Truchon />} />
        <Route path="/artisans/bellemare" element={<VallisBellemare />} />
        <Route path="/artisans/boutot" element={<BoutotFils />} />
        <Route path="/artisans/carignan" element={<ErnestCarignan />} />
        <Route path="/artisans/charbonneau" element={<RoydenCharbonneau />} />

        // autres routes artisans //
      </Routes>
    </BrowserRouter>
  );
}

export default App;