import React, { useEffect, useRef, useState } from "react";
import {
  Atom,
  BookOpen,
  Trophy,
  ChartNoAxesColumnIncreasing,
  ChevronRight,
  FlaskConical,
  Play,
  Star,
  Lock,
  Zap,
} from "lucide-react";
import "./App.css";

const features = [
  {
    icon: <Atom />,
    title: "Build Molecules",
    description: "Drag, drop, and connect atoms to create structures.",
  },
  {
    icon: <BookOpen />,
    title: "Learn Concepts",
    description: "Understand bonding, valence electrons, and more.",
  },
  {
    icon: <Trophy />,
    title: "Complete Challenges",
    description: "Solve puzzles and earn rewards.",
  },
  {
    icon: <ChartNoAxesColumnIncreasing />,
    title: "Track Progress",
    description: "See your growth and unlock new levels.",
  },
];

function Navbar({ activeSection = "home", onNavigate = () => {} }) {
  const links = [
    ["home", "Home"],
    ["build", "Build"],
    ["learn", "Learn"],
    ["challenges", "Challenges"],
    ["progress", "Progress"],
  ];

  return (
    <header className="topbar">
      <button className="topbar-brand" type="button" onClick={() => onNavigate("home")}>
        <span className="topbar-brand-icon">✦</span>
        <span>Chem<span className="topbar-brand-accent">Crafter</span></span>
      </button>
      <nav className="topbar-links" aria-label="Main navigation">
        {links.map(([section, label]) => (
          <button
            key={section}
            type="button"
            className={activeSection === section ? "active" : ""}
            onClick={() => onNavigate(section)}
          >
            {label}
          </button>
        ))}
      </nav>
      <span className="topbar-status"><span className="status-dot" /> CHEMISTRY LAB</span>
    </header>
  );
}

function Hero({ onNavigate = () => {} }) {
  return (
    <section className="hero" id="home">

      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-logo">
            <span>🫧</span>
            <h1>Chem<span>Crafter</span></h1>
          </div>

          <h2>Build Molecules. Explore Bonds.<br />Master Chemistry.</h2>

          <p>
            An interactive learning platform where you can
            simulate chemical bonding, build molecules,
            and discover the building blocks of the world.
          </p>

          <button type="button" className="primary-btn" onClick={() => onNavigate("build")}>
            Start Building <ChevronRight size={21} />
          </button>
        </div>

        <div className="hero-visual">
          <div className="floating-atom atom-blue">Na</div>
          <div className="floating-atom atom-red">O</div>
          <div className="floating-atom atom-green">Cl</div>
          <div className="floating-atom atom-white">H</div>
          <div className="floating-atom atom-purple">N</div>
          <div className="visual-caption">
            <Atom size={18} /> Explore the world of molecules
          </div>
        </div>
      </div>

      <div className="feature-strip">
        {features.map((feature, index) => (
          <div className="feature-item" key={index}>
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const molecules = [
  // BASIC MOLECULES
  { formula: "H2O", atoms: { H: 2, O: 1 }, name: "Water" },
  { formula: "CO2", atoms: { C: 1, O: 2 }, name: "Carbon Dioxide" },
  { formula: "O2", atoms: { O: 2 }, name: "Oxygen" },
  { formula: "NH3", atoms: { N: 1, H: 3 }, name: "Ammonia" },

  // COVALENT COMPOUNDS
  { formula: "CO", atoms: { C: 1, O: 1 }, name: "Carbon Monoxide" },
  { formula: "CH4", atoms: { C: 1, H: 4 }, name: "Methane" },
  { formula: "H2O2", atoms: { H: 2, O: 2 }, name: "Hydrogen Peroxide" },
  { formula: "SO2", atoms: { S: 1, O: 2 }, name: "Sulfur Dioxide" },
  { formula: "SO3", atoms: { S: 1, O: 3 }, name: "Sulfur Trioxide" },
  { formula: "NO2", atoms: { N: 1, O: 2 }, name: "Nitrogen Dioxide" },
  { formula: "H2S", atoms: { H: 2, S: 1 }, name: "Hydrogen Sulfide" },
  { formula: "HCl", atoms: { H: 1, Cl: 1 }, name: "Hydrogen Chloride" },
  { formula: "HF", atoms: { H: 1, F: 1 }, name: "Hydrogen Fluoride" },
  { formula: "PH3", atoms: { P: 1, H: 3 }, name: "Phosphine" },
  { formula: "SiH4", atoms: { Si: 1, H: 4 }, name: "Silane" },
  
  // MORE COVALENT COMPOUNDS
  { formula: "C2H6", atoms: { C: 2, H: 6 }, name: "Ethane" },
  { formula: "C2H4", atoms: { C: 2, H: 4 }, name: "Ethene" },
  { formula: "C2H2", atoms: { C: 2, H: 2 }, name: "Ethyne" },
  { formula: "C3H8", atoms: { C: 3, H: 8 }, name: "Propane" },
  { formula: "C3H6", atoms: { C: 3, H: 6 }, name: "Propene" },
  { formula: "C4H10", atoms: { C: 4, H: 10 }, name: "Butane" },
  { formula: "CH4O", atoms: { C: 1, H: 4, O: 1 }, name: "Methanol" },
  { formula: "C2H6O", atoms: { C: 2, H: 6, O: 1 }, name: "Ethanol" },
  { formula: "CH2O", atoms: { C: 1, H: 2, O: 1 }, name: "Formaldehyde" },
  { formula: "C3H6O", atoms: { C: 3, H: 6, O: 1 }, name: "Acetone" },
  { formula: "C2H4O2", atoms: { C: 2, H: 4, O: 2 }, name: "Acetic Acid" },
  { formula: "C6H12O6", atoms: { C: 6, H: 12, O: 6 }, name: "Glucose" },
  { formula: "C12H22O11", atoms: { C: 12, H: 22, O: 11 }, name: "Sucrose" },
  { formula: "C6H6", atoms: { C: 6, H: 6 }, name: "Benzene" },

    // IONIC COMPOUNDS
  { formula: "NaCl", atoms: { Na: 1, Cl: 1 }, name: "Sodium Chloride" },
  { formula: "KCl", atoms: { K: 1, Cl: 1 }, name: "Potassium Chloride" },
  { formula: "LiF", atoms: { Li: 1, F: 1 }, name: "Lithium Fluoride" },
  { formula: "MgO", atoms: { Mg: 1, O: 1 }, name: "Magnesium Oxide" },
  { formula: "CaO", atoms: { Ca: 1, O: 1 }, name: "Calcium Oxide" },
  { formula: "MgCl2", atoms: { Mg: 1, Cl: 2 }, name: "Magnesium Chloride" },
  { formula: "CaCl2", atoms: { Ca: 1, Cl: 2 }, name: "Calcium Chloride" },
  { formula: "Al2O3", atoms: { Al: 2, O: 3 }, name: "Aluminum Oxide" },
  { formula: "Na2O", atoms: { Na: 2, O: 1 }, name: "Sodium Oxide" },
  { formula: "K2O", atoms: { K: 2, O: 1 }, name: "Potassium Oxide" },
  { formula: "Li2O", atoms: { Li: 2, O: 1 }, name: "Lithium Oxide" },
  { formula: "Na2S", atoms: { Na: 2, S: 1 }, name: "Sodium Sulfide" },
  { formula: "CaS", atoms: { Ca: 1, S: 1 }, name: "Calcium Sulfide" },
  { formula: "MgS", atoms: { Mg: 1, S: 1 }, name: "Magnesium Sulfide" },
  { formula: "AlCl3", atoms: { Al: 1, Cl: 3 }, name: "Aluminum Chloride" },
  { formula: "FeCl2", atoms: { Fe: 1, Cl: 2 }, name: "Iron(II) Chloride" },
  { formula: "FeCl3", atoms: { Fe: 1, Cl: 3 }, name: "Iron(III) Chloride" },
  { formula: "CuO", atoms: { Cu: 1, O: 1 }, name: "Copper(II) Oxide" },
  { formula: "Cu2O", atoms: { Cu: 2, O: 1 }, name: "Copper(I) Oxide" },
  { formula: "ZnO", atoms: { Zn: 1, O: 1 }, name: "Zinc Oxide" },
  { formula: "AgCl", atoms: { Ag: 1, Cl: 1 }, name: "Silver Chloride" },
  { formula: "BaCl2", atoms: { Ba: 1, Cl: 2 }, name: "Barium Chloride" },
  { formula: "CaBr2", atoms: { Ca: 1, Br: 2 }, name: "Calcium Bromide" },
  { formula: "NaBr", atoms: { Na: 1, Br: 1 }, name: "Sodium Bromide" },
  { formula: "KI", atoms: { K: 1, I: 1 }, name: "Potassium Iodide" },
  
    // POLYATOMIC IONIC COMPOUNDS
  { formula: "NaOH", atoms: { Na: 1, O: 1, H: 1 }, name: "Sodium Hydroxide" },
  { formula: "KOH", atoms: { K: 1, O: 1, H: 1 }, name: "Potassium Hydroxide" },
  { formula: "Ca(OH)2", atoms: { Ca: 1, O: 2, H: 2 }, name: "Calcium Hydroxide" },
  { formula: "Mg(OH)2", atoms: { Mg: 1, O: 2, H: 2 }, name: "Magnesium Hydroxide" },
  { formula: "NaNO3", atoms: { Na: 1, N: 1, O: 3 }, name: "Sodium Nitrate" },
  { formula: "KNO3", atoms: { K: 1, N: 1, O: 3 }, name: "Potassium Nitrate" },
  { formula: "Ca(NO3)2", atoms: { Ca: 1, N: 2, O: 6 }, name: "Calcium Nitrate" },
  { formula: "Na2SO4", atoms: { Na: 2, S: 1, O: 4 }, name: "Sodium Sulfate" },
  { formula: "MgSO4", atoms: { Mg: 1, S: 1, O: 4 }, name: "Magnesium Sulfate" },
  { formula: "CaSO4", atoms: { Ca: 1, S: 1, O: 4 }, name: "Calcium Sulfate" },
  { formula: "CuSO4", atoms: { Cu: 1, S: 1, O: 4 }, name: "Copper(II) Sulfate" },
  { formula: "Na2CO3", atoms: { Na: 2, C: 1, O: 3 }, name: "Sodium Carbonate" },
  { formula: "CaCO3", atoms: { Ca: 1, C: 1, O: 3 }, name: "Calcium Carbonate" },
  { formula: "K2CO3", atoms: { K: 2, C: 1, O: 3 }, name: "Potassium Carbonate" },
  { formula: "Na3PO4", atoms: { Na: 3, P: 1, O: 4 }, name: "Sodium Phosphate" },
  { formula: "Ca3(PO4)2", atoms: { Ca: 3, P: 2, O: 8 }, name: "Calcium Phosphate" },
  { formula: "NH4Cl", atoms: { N: 1, H: 4, Cl: 1 }, name: "Ammonium Chloride" },
  { formula: "(NH4)2SO4", atoms: { N: 2, H: 8, S: 1, O: 4 }, name: "Ammonium Sulfate" },
  { formula: "NH4NO3", atoms: { N: 2, H: 4, O: 3 }, name: "Ammonium Nitrate" },
  { formula: "NaHCO3", atoms: { Na: 1, H: 1, C: 1, O: 3 }, name: "Sodium Bicarbonate" },
  
    // ELEMENTAL MOLECULES
  { formula: "H2", atoms: { H: 2 }, name: "Hydrogen" },
  { formula: "N2", atoms: { N: 2 }, name: "Nitrogen" },
  { formula: "F2", atoms: { F: 2 }, name: "Fluorine" },
  { formula: "Cl2", atoms: { Cl: 2 }, name: "Chlorine" },
  { formula: "Br2", atoms: { Br: 2 }, name: "Bromine" },
  { formula: "I2", atoms: { I: 2 }, name: "Iodine" },
  { formula: "O3", atoms: { O: 3 }, name: "Ozone" },
  { formula: "P4", atoms: { P: 4 }, name: "Phosphorus" },
  { formula: "S8", atoms: { S: 8 }, name: "Sulfur" },
  { formula: "He", atoms: { He: 1 }, name: "Helium" },
  { formula: "Ne", atoms: { Ne: 1 }, name: "Neon" },
  { formula: "Ar", atoms: { Ar: 1 }, name: "Argon" },
  { formula: "Kr", atoms: { Kr: 1 }, name: "Krypton" },
  { formula: "Xe", atoms: { Xe: 1 }, name: "Xenon" },
  
  // ADVANCED AND BIOLOGICAL MOLECULES
  { formula: "CH4N2O", atoms: { C: 1, H: 4, N: 2, O: 1 }, name: "Urea" },
  { formula: "C6H8O7", atoms: { C: 6, H: 8, O: 7 }, name: "Citric Acid" },
  { formula: "C3H6O3", atoms: { C: 3, H: 6, O: 3 }, name: "Lactic Acid" },
  { formula: "C2H5NO2", atoms: { C: 2, H: 5, N: 1, O: 2 }, name: "Glycine" },
  { formula: "C3H7NO2", atoms: { C: 3, H: 7, N: 1, O: 2 }, name: "Alanine" },
  { formula: "C5H10O5", atoms: { C: 5, H: 10, O: 5 }, name: "Ribose" },
  { formula: "C6H12O6", atoms: { C: 6, H: 12, O: 6 }, name: "Fructose" },
  { formula: "C8H10N4O2", atoms: { C: 8, H: 10, N: 4, O: 2 }, name: "Caffeine" },
  { formula: "C9H8O4", atoms: { C: 9, H: 8, O: 4 }, name: "Aspirin" },
  { formula: "C27H46O", atoms: { C: 27, H: 46, O: 1 }, name: "Cholesterol" },
];


// Verified teaching templates for common, small molecules. Coordinates are
// schematic 2D projections; geometry labels identify the intended molecular shape.
const structureCatalog = {
  Water: { geometry: "Bent · approximately 104.5°", nodes: [{e:"O",x:160,y:108},{e:"H",x:94,y:151},{e:"H",x:226,y:151}], bonds:[[0,1,1],[0,2,1]] },
  "Carbon Dioxide": { geometry: "Linear · 180°", nodes: [{e:"O",x:72,y:110},{e:"C",x:160,y:110},{e:"O",x:248,y:110}], bonds:[[0,1,2],[1,2,2]] },
  Oxygen: { geometry: "Diatomic · O=O", nodes: [{e:"O",x:126,y:110},{e:"O",x:194,y:110}], bonds:[[0,1,2]] },
  Ammonia: { geometry: "Trigonal pyramidal", nodes: [{e:"N",x:160,y:91},{e:"H",x:88,y:151},{e:"H",x:232,y:151},{e:"H",x:160,y:183}], bonds:[[0,1,1],[0,2,1],[0,3,1]] },
  "Carbon Monoxide": { geometry: "Diatomic · C≡O", nodes: [{e:"C",x:126,y:110},{e:"O",x:194,y:110}], bonds:[[0,1,3]] },
  Methane: { geometry: "Tetrahedral · approximately 109.5°", nodes: [{e:"C",x:160,y:110},{e:"H",x:160,y:36},{e:"H",x:85,y:139},{e:"H",x:235,y:139},{e:"H",x:160,y:190}], bonds:[[0,1,1],[0,2,1],[0,3,1],[0,4,1]] },
  "Hydrogen Peroxide": { geometry: "Non-planar · H–O–O–H", nodes: [{e:"H",x:65,y:110},{e:"O",x:125,y:110},{e:"O",x:195,y:110},{e:"H",x:255,y:110}], bonds:[[0,1,1],[1,2,1],[2,3,1]] },
  "Sulfur Dioxide": { geometry: "Bent", nodes: [{e:"S",x:160,y:110},{e:"O",x:85,y:55},{e:"O",x:235,y:55}], bonds:[[0,1,2],[0,2,2]] },
  "Sulfur Trioxide": { geometry: "Trigonal planar", nodes: [{e:"S",x:160,y:110},{e:"O",x:160,y:35},{e:"O",x:95,y:148},{e:"O",x:225,y:148}], bonds:[[0,1,2],[0,2,2],[0,3,2]] },
  "Nitrogen Dioxide": { geometry: "Bent", nodes: [{e:"N",x:160,y:110},{e:"O",x:90,y:55},{e:"O",x:230,y:55}], bonds:[[0,1,2],[0,2,1]] },
  "Hydrogen Sulfide": { geometry: "Bent", nodes: [{e:"S",x:160,y:110},{e:"H",x:92,y:153},{e:"H",x:228,y:153}], bonds:[[0,1,1],[0,2,1]] },
  "Hydrogen Chloride": { geometry: "Diatomic · H–Cl", nodes: [{e:"H",x:126,y:110},{e:"Cl",x:194,y:110}], bonds:[[0,1,1]] },
  "Hydrogen Fluoride": { geometry: "Diatomic · H–F", nodes: [{e:"H",x:126,y:110},{e:"F",x:194,y:110}], bonds:[[0,1,1]] },
  Phosphine: { geometry: "Trigonal pyramidal", nodes: [{e:"P",x:160,y:91},{e:"H",x:88,y:151},{e:"H",x:232,y:151},{e:"H",x:160,y:183}], bonds:[[0,1,1],[0,2,1],[0,3,1]] },
  Silane: { geometry: "Tetrahedral", nodes: [{e:"Si",x:160,y:110},{e:"H",x:160,y:36},{e:"H",x:85,y:139},{e:"H",x:235,y:139},{e:"H",x:160,y:190}], bonds:[[0,1,1],[0,2,1],[0,3,1],[0,4,1]] },
  Hydrogen: { geometry: "Diatomic · H–H", nodes: [{e:"H",x:126,y:110},{e:"H",x:194,y:110}], bonds:[[0,1,1]] },
  Nitrogen: { geometry: "Diatomic · N≡N", nodes: [{e:"N",x:126,y:110},{e:"N",x:194,y:110}], bonds:[[0,1,3]] },
  Fluorine: { geometry: "Diatomic · F–F", nodes: [{e:"F",x:126,y:110},{e:"F",x:194,y:110}], bonds:[[0,1,1]] },
  Chlorine: { geometry: "Diatomic · Cl–Cl", nodes: [{e:"Cl",x:126,y:110},{e:"Cl",x:194,y:110}], bonds:[[0,1,1]] },
  Bromine: { geometry: "Diatomic · Br–Br", nodes: [{e:"Br",x:126,y:110},{e:"Br",x:194,y:110}], bonds:[[0,1,1]] },
  Ozone: { geometry: "Bent · resonance structure", nodes: [{e:"O",x:160,y:110},{e:"O",x:91,y:65},{e:"O",x:229,y:65}], bonds:[[0,1,1],[0,2,2]] },
  Ethane: { geometry: "Two tetrahedral carbon centers · C–C single bond", nodes: [{e:"C",x:125,y:110},{e:"C",x:195,y:110},{e:"H",x:75,y:65},{e:"H",x:75,y:155},{e:"H",x:125,y:190},{e:"H",x:245,y:65},{e:"H",x:245,y:155},{e:"H",x:195,y:30}], bonds:[[0,1,1],[0,2,1],[0,3,1],[0,4,1],[1,5,1],[1,6,1],[1,7,1]] },
  Ethene: { geometry: "Trigonal planar around each carbon · C=C", nodes: [{e:"C",x:125,y:110},{e:"C",x:195,y:110},{e:"H",x:75,y:65},{e:"H",x:75,y:155},{e:"H",x:245,y:65},{e:"H",x:245,y:155}], bonds:[[0,1,2],[0,2,1],[0,3,1],[1,4,1],[1,5,1]] },
  Ethyne: { geometry: "Linear · H–C≡C–H", nodes: [{e:"H",x:45,y:110},{e:"C",x:115,y:110},{e:"C",x:205,y:110},{e:"H",x:275,y:110}], bonds:[[0,1,1],[1,2,3],[2,3,1]] },
  Propane: { geometry: "Three-carbon chain · tetrahedral carbon centers", nodes: [{e:"C",x:85,y:115},{e:"C",x:160,y:115},{e:"C",x:235,y:115},{e:"H",x:45,y:55},{e:"H",x:45,y:175},{e:"H",x:85,y:190},{e:"H",x:160,y:45},{e:"H",x:160,y:185},{e:"H",x:275,y:55},{e:"H",x:275,y:175},{e:"H",x:235,y:35}], bonds:[[0,1,1],[1,2,1],[0,3,1],[0,4,1],[0,5,1],[1,6,1],[1,7,1],[2,8,1],[2,9,1],[2,10,1]] },
  Propene: { geometry: "Terminal alkene · C=C", nodes: [{e:"C",x:75,y:115},{e:"C",x:145,y:115},{e:"C",x:225,y:115},{e:"H",x:35,y:55},{e:"H",x:35,y:175},{e:"H",x:145,y:45},{e:"H",x:265,y:55},{e:"H",x:265,y:175},{e:"H",x:225,y:195}], bonds:[[0,1,2],[1,2,1],[0,3,1],[0,4,1],[1,5,1],[2,6,1],[2,7,1],[2,8,1]] },
  Butane: { geometry: "Four-carbon chain · schematic 2D projection", nodes: [{e:"C",x:55,y:110},{e:"C",x:125,y:110},{e:"C",x:195,y:110},{e:"C",x:265,y:110},{e:"H",x:30,y:50},{e:"H",x:30,y:170},{e:"H",x:55,y:190},{e:"H",x:125,y:45},{e:"H",x:125,y:175},{e:"H",x:195,y:45},{e:"H",x:195,y:175},{e:"H",x:290,y:50},{e:"H",x:290,y:170},{e:"H",x:265,y:30}], bonds:[[0,1,1],[1,2,1],[2,3,1],[0,4,1],[0,5,1],[0,6,1],[1,7,1],[1,8,1],[2,9,1],[2,10,1],[3,11,1],[3,12,1],[3,13,1]] },
  Methanol: { geometry: "Tetrahedral carbon · hydroxyl group", nodes: [{e:"C",x:135,y:110},{e:"O",x:205,y:110},{e:"H",x:85,y:55},{e:"H",x:85,y:165},{e:"H",x:135,y:185},{e:"H",x:255,y:110}], bonds:[[0,1,1],[0,2,1],[0,3,1],[0,4,1],[1,5,1]] },
  Ethanol: { geometry: "Two-carbon chain · terminal hydroxyl group", nodes: [{e:"C",x:85,y:110},{e:"C",x:155,y:110},{e:"O",x:225,y:110},{e:"H",x:35,y:55},{e:"H",x:35,y:165},{e:"H",x:85,y:190},{e:"H",x:155,y:45},{e:"H",x:155,y:175},{e:"H",x:275,y:110}], bonds:[[0,1,1],[1,2,1],[0,3,1],[0,4,1],[0,5,1],[1,6,1],[1,7,1],[2,8,1]] },
  Formaldehyde: { geometry: "Trigonal planar around carbon · C=O", nodes: [{e:"C",x:160,y:125},{e:"O",x:160,y:50},{e:"H",x:90,y:165},{e:"H",x:230,y:165}], bonds:[[0,1,2],[0,2,1],[0,3,1]] },
  Acetone: { geometry: "Carbonyl group · C=O", nodes: [{e:"C",x:75,y:130},{e:"C",x:160,y:130},{e:"C",x:245,y:130},{e:"O",x:160,y:45},{e:"H",x:35,y:65},{e:"H",x:35,y:190},{e:"H",x:75,y:205},{e:"H",x:245,y:55},{e:"H",x:285,y:190},{e:"H",x:245,y:205}], bonds:[[0,1,1],[1,2,1],[1,3,2],[0,4,1],[0,5,1],[0,6,1],[2,7,1],[2,8,1],[2,9,1]] },
  "Acetic Acid": { geometry: "Carboxyl group · resonance between C–O bonds", nodes: [{e:"C",x:75,y:120},{e:"C",x:160,y:120},{e:"O",x:160,y:45},{e:"O",x:235,y:145},{e:"H",x:35,y:55},{e:"H",x:35,y:180},{e:"H",x:75,y:200},{e:"H",x:285,y:145}], bonds:[[0,1,1],[1,2,2],[1,3,1],[0,4,1],[0,5,1],[0,6,1],[3,7,1]] },
  Benzene: { geometry: "Planar six-membered ring · delocalized π system", nodes: [{e:"C",x:160,y:45},{e:"C",x:225,y:82},{e:"C",x:225,y:158},{e:"C",x:160,y:195},{e:"C",x:95,y:158},{e:"C",x:95,y:82},{e:"H",x:160,y:15},{e:"H",x:270,y:65},{e:"H",x:270,y:175},{e:"H",x:160,y:215},{e:"H",x:50,y:175},{e:"H",x:50,y:65}], bonds:[[0,1,2],[1,2,1],[2,3,2],[3,4,1],[4,5,2],[5,0,1],[0,6,1],[1,7,1],[2,8,1],[3,9,1],[4,10,1],[5,11,1]] },
  Phosphorus: { geometry: "P₄ tetrahedral molecular allotrope · schematic projection", nodes: [{e:"P",x:160,y:45},{e:"P",x:90,y:155},{e:"P",x:230,y:155},{e:"P",x:160,y:125}], bonds:[[0,1,1],[0,2,1],[0,3,1],[1,2,1],[1,3,1],[2,3,1]] },
  Sulfur: { geometry: "S₈ puckered ring allotrope · simplified ring projection", nodes: [{e:"S",x:160,y:35},{e:"S",x:225,y:65},{e:"S",x:255,y:125},{e:"S",x:225,y:185},{e:"S",x:160,y:205},{e:"S",x:95,y:185},{e:"S",x:65,y:125},{e:"S",x:95,y:65}], bonds:[[0,1,1],[1,2,1],[2,3,1],[3,4,1],[4,5,1],[5,6,1],[6,7,1],[7,0,1]] },
  Helium: { geometry: "Monatomic noble gas · single atom", nodes: [{e:"He",x:160,y:110}], bonds:[] },
  Neon: { geometry: "Monatomic noble gas · single atom", nodes: [{e:"Ne",x:160,y:110}], bonds:[] },
  Argon: { geometry: "Monatomic noble gas · single atom", nodes: [{e:"Ar",x:160,y:110}], bonds:[] },
  Krypton: { geometry: "Monatomic noble gas · single atom", nodes: [{e:"Kr",x:160,y:110}], bonds:[] },
  Xenon: { geometry: "Monatomic noble gas · single atom", nodes: [{e:"Xe",x:160,y:110}], bonds:[] },
};

const ionicCompoundNames = new Set([
  "Sodium Chloride", "Potassium Chloride", "Lithium Fluoride", "Magnesium Oxide", "Calcium Oxide",
  "Magnesium Chloride", "Calcium Chloride", "Aluminum Oxide", "Sodium Oxide", "Potassium Oxide",
  "Lithium Oxide", "Sodium Sulfide", "Calcium Sulfide", "Magnesium Sulfide", "Aluminum Chloride",
  "Iron(II) Chloride", "Iron(III) Chloride", "Copper(II) Oxide", "Copper(I) Oxide", "Zinc Oxide",
  "Silver Chloride", "Barium Chloride", "Calcium Bromide", "Sodium Bromide", "Potassium Iodide",
  "Sodium Hydroxide", "Potassium Hydroxide", "Calcium Hydroxide", "Magnesium Hydroxide",
  "Sodium Nitrate", "Potassium Nitrate", "Calcium Nitrate", "Sodium Sulfate", "Magnesium Sulfate",
  "Calcium Sulfate", "Copper(II) Sulfate", "Sodium Carbonate", "Calcium Carbonate", "Potassium Carbonate",
  "Sodium Phosphate", "Calcium Phosphate", "Ammonium Chloride", "Ammonium Sulfate", "Ammonium Nitrate",
  "Sodium Bicarbonate"
]);

const elementColors = {
  H: "#e8eef5", C: "#515b68", N: "#397fd1", O: "#df5555", S: "#d9b53f",
  P: "#e39a43", F: "#56b879", Cl: "#45ad70", Br: "#a66a45", Si: "#d0a56b",
  Na: "#9b78d4", K: "#9b78d4", Li: "#9b78d4", Mg: "#7e9fb7", Ca: "#7e9fb7",
  Al: "#a9b5c2", Fe: "#b8754c", Cu: "#c47b50", Zn: "#8ca6b8"
};

function MolecularViewer({ molecule, modelView, setModelView }) {
  const [rotation, setRotation] = useState({ x: -18, y: 24 });
  const [zoom, setZoom] = useState(1);
  const structure = structureCatalog[molecule.name];
  const atomTotal = Object.values(molecule.atoms).reduce((sum, count) => sum + count, 0);

  const handlePointerMove = (event) => {
    if (modelView !== "3D" || event.buttons !== 1) return;
    setRotation((current) => ({
      x: Math.max(-75, Math.min(75, current.x + event.movementY * 0.6)),
      y: current.y + event.movementX * 0.6,
    }));
  };

  const renderIonicLattice = () => (
    <div className={`composition-preview ionic-lattice-preview ${modelView === "3D" ? "composition-preview-3d" : ""}`}>
      <div className={`composition-stage ${modelView === "3D" ? "drag-enabled" : ""}`} onPointerMove={handlePointerMove} onPointerDown={(event) => { if (modelView === "3D") event.currentTarget.setPointerCapture(event.pointerId); }} title="Conceptual alternating-ion lattice schematic">
        <svg className="composition-svg" viewBox="0 0 360 220" role="img" aria-label={`${molecule.name} conceptual ionic lattice schematic; not a crystallographic unit cell`}>
          <g style={{ transform: modelView === "3D" ? `perspective(800px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${zoom})` : `scale(${zoom})` }}>
            {Array.from({ length: 16 }, (_, index) => {
              const col = index % 4; const row = Math.floor(index / 4);
              const x = 78 + col * 68; const y = 32 + row * 51;
              const positive = (row + col) % 2 === 0;
              return <g key={index}>
                <circle cx={x} cy={y} r="22" fill={positive ? "#9b78d4" : "#45ad70"} stroke="#dce8f3" strokeWidth="1.5" />
                <circle cx={x - 7} cy={y - 8} r="5" className="atom-highlight" />
                <text x={x} y={y + 7} textAnchor="middle" fill="#fff" fontSize="25" fontWeight="800">{positive ? "+" : "−"}</text>
              </g>;
            })}
          </g>
        </svg>
        {modelView === "3D" && <span className="drag-hint">DRAG TO ROTATE SCHEMATIC</span>}
      </div>
      <div className="composition-blocks">
        {Object.entries(molecule.atoms).map(([symbol, count]) => <div className="composition-block" key={symbol}><span className="composition-symbol" style={{ background: elementColors[symbol] || "#63829b" }}>{symbol}</span><strong>× {count}</strong></div>)}
      </div>
      <p>Conceptual ionic-lattice schematic showing alternating positive and negative ions. It is not a compound-specific crystal structure or unit cell; the formula and ion arrangement vary by substance.</p>
    </div>
  );

  const renderComposition = () => {
    // A visual atom-count view is provided for every library entry without a verified
    // connectivity template. It deliberately draws NO bonds, so it cannot be mistaken
    // for a scientifically verified molecular structure.
    const atomNodes = Object.entries(molecule.atoms).flatMap(([symbol, count]) =>
      Array.from({ length: count }, (_, index) => ({ symbol, key: `${symbol}-${index}` }))
    ).slice(0, 36);
    return (
      <div className={`composition-preview ${modelView === "3D" ? "composition-preview-3d" : ""}`}>
        <div
          className={`composition-stage ${modelView === "3D" ? "drag-enabled" : ""}`}
          onPointerMove={handlePointerMove}
          onPointerDown={(event) => { if (modelView === "3D") event.currentTarget.setPointerCapture(event.pointerId); }}
          title={modelView === "3D" ? "Click and drag to rotate the composition preview" : "Atom composition preview"}
        >
          <svg className="composition-svg" viewBox="0 0 360 220" role="img" aria-label={`${molecule.name} atom composition preview, not a bond structure`}>
            <g style={{ transform: modelView === "3D" ? `perspective(800px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${zoom})` : `scale(${zoom})` }}>
              {atomNodes.map((atom, index) => {
                const col = index % 6;
                const row = Math.floor(index / 6);
                const x = 52 + col * 51;
                const y = 38 + row * 29;
                const fill = elementColors[atom.symbol] || "#63829b";
                return <g key={atom.key} className="composition-atom">
                  <circle cx={x} cy={y} r="15" fill={fill} />
                  <circle cx={x - 4} cy={y - 5} r="4" className="atom-highlight" />
                  <text x={x} y={y + 4} textAnchor="middle" className={`atom-label ${["H","S","P","Si"].includes(atom.symbol) ? "dark-label" : ""}`}>{atom.symbol}</text>
                </g>;
              })}
            </g>
          </svg>
          {modelView === "3D" && <span className="drag-hint">DRAG TO ROTATE PREVIEW</span>}
        </div>
        <div className="composition-blocks">
          {Object.entries(molecule.atoms).map(([symbol, count]) => (
            <div className="composition-block" key={symbol}>
              <span className="composition-symbol" style={{ background: elementColors[symbol] || "#63829b", color: ["H","S","P","Si"].includes(symbol) ? "#102235" : "#fff" }}>{symbol}</span>
              <strong>× {count}</strong>
            </div>
          ))}
        </div>
        <p>{ionicCompoundNames.has(molecule.name)
          ? "Ionic formula-unit preview: ionic solids form extended crystal lattices, not separate molecules. This view shows the formula composition, not a full lattice unit cell."
          : "Atom-composition preview: all atoms in the formula are represented, but bonds and geometry are not drawn until a verified structural template is added."}</p>
      </div>
    );
  };

  return (
    <section className="molecule-model-panel">
      <div className="model-heading">
        <div>
          <span className="model-eyebrow">MOLECULAR VIEWER</span>
          <h3>{molecule.name}</h3>
          <p>{molecule.formula} <span>·</span> {atomTotal} total atoms</p>
        </div>
        <div className="model-switch" role="group" aria-label="Molecular model view">
          <button type="button" className={modelView === "2D" ? "active" : ""} onClick={() => setModelView("2D")}>2D</button>
          <button type="button" className={modelView === "3D" ? "active" : ""} onClick={() => setModelView("3D")}>3D</button>
        </div>
      </div>

      <div className={`model-display ${modelView === "3D" ? "is-3d" : "is-2d"}`}>
        {structure ? (
          <div
            className={`molecule-stage ${modelView === "3D" ? "drag-enabled" : ""}`}
            onPointerMove={handlePointerMove}
            onPointerDown={(event) => { if (modelView === "3D") event.currentTarget.setPointerCapture(event.pointerId); }}
            title={modelView === "3D" ? "Click and drag to rotate the model" : "2D molecular structure"}
          >
            <svg className={`molecule-svg ${modelView === "3D" ? "molecule-svg-3d" : ""}`} viewBox="0 0 320 220" role="img" aria-label={`${molecule.name} molecular structure`}>
              <g className="molecule-rotation" style={{ transform: modelView === "3D" ? `perspective(850px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${zoom})` : `scale(${zoom})` }}>
                {structure.bonds.flatMap(([from, to, order = 1], bondIndex) => {
                  const a = structure.nodes[from];
                  const b = structure.nodes[to];
                  const dx = b.x - a.x;
                  const dy = b.y - a.y;
                  const length = Math.sqrt(dx * dx + dy * dy) || 1;
                  const px = (-dy / length) * 4;
                  const py = (dx / length) * 4;
                  return Array.from({ length: order }, (_, lineIndex) => {
                    const shift = (lineIndex - (order - 1) / 2) * 7;
                    return <line key={`${bondIndex}-${lineIndex}`} className="molecule-bond" x1={a.x + px * shift / 4} y1={a.y + py * shift / 4} x2={b.x + px * shift / 4} y2={b.y + py * shift / 4} />;
                  });
                })}
                {structure.nodes.map((node, index) => (
                  <g key={`${node.e}-${index}`} className="molecule-atom-node">
                    <circle cx={node.x} cy={node.y} r={node.e.length > 1 ? 22 : 20} fill={elementColors[node.e] || "#63829b"} />
                    <circle cx={node.x - 6} cy={node.y - 7} r="5" className="atom-highlight" />
                    <text x={node.x} y={node.y + 5} textAnchor="middle" className={`atom-label ${["H","S","P","Si"].includes(node.e) ? "dark-label" : ""}`}>{node.e}</text>
                  </g>
                ))}
              </g>
            </svg>
            {modelView === "3D" && <span className="drag-hint">DRAG TO ROTATE</span>}
          </div>
        ) : ionicCompoundNames.has(molecule.name) ? renderIonicLattice() : renderComposition()}
      </div>

      <div className="model-footer">
        <div className="model-legend">
          {Object.keys(molecule.atoms).map((symbol) => (
            <span key={symbol}><i style={{ background: elementColors[symbol] || "#63829b" }} />{symbol}</span>
          ))}
          {structure && <span className="geometry-label">{structure.geometry}</span>}
        </div>
        <div className="model-controls">
          <button type="button" onClick={() => setZoom((value) => Math.max(0.75, value - 0.1))} aria-label="Zoom out">−</button>
          <button type="button" onClick={() => setZoom((value) => Math.min(1.35, value + 0.1))} aria-label="Zoom in">+</button>
          {modelView === "3D" && <button type="button" onClick={() => { setRotation({ x: -18, y: 24 }); setZoom(1); }}>Reset</button>}
        </div>
      </div>
      {!structure && !ionicCompoundNames.has(molecule.name) && <p className="model-note">Preview mode · atom composition is shown without inventing chemical bonds.</p>}
    </section>
  );
}

function MoleculePreview() {
  const [placedAtoms, setPlacedAtoms] = useState([]);
  const [selectedElement, setSelectedElement] = useState("H");
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isTableExpanded, setIsTableExpanded] = useState(false);

  const [activeMolecule, setActiveMolecule] = useState(molecules[0]);
  const [modelView, setModelView] = useState("2D");
  const [notification, setNotification] = useState(null);
  const notificationTimer = useRef(null);

  const showNotification = (type, title, message) => {
    setNotification({ type, title, message });
    if (notificationTimer.current) window.clearTimeout(notificationTimer.current);
    notificationTimer.current = window.setTimeout(() => setNotification(null), 4200);
  };

  useEffect(() => () => {
    if (notificationTimer.current) window.clearTimeout(notificationTimer.current);
  }, []);
  const atomCounts = placedAtoms.filter(Boolean).reduce((counts, atom) => {
  counts[atom] = (counts[atom] || 0) + 1;
  return counts;
}, {});

const formulaOrder = Object.keys(atomCounts).sort((a, b) => {
  if (a === "C") return -1;
  if (b === "C") return 1;
  if (a === "H") return -1;
  if (b === "H") return 1;
  return a.localeCompare(b);
});
const molecularFormula = formulaOrder
  .map((atom) => `${atom}${atomCounts[atom] > 1 ? atomCounts[atom] : ""}`)
  .join("") || "—";
const hasAtomsBeyondDefault = placedAtoms.slice(36).some(Boolean);

const elements = [
  // METALS (18)
  ["Li", "Lithium", "element-li"],
  ["Na", "Sodium", "element-na"],
  ["K", "Potassium", "element-k"],
  ["Mg", "Magnesium", "element-mg"],
  ["Ca", "Calcium", "element-ca"],
  ["Al", "Aluminum", "element-al"],
  ["Fe", "Iron", "element-fe"],
  ["Cu", "Copper", "element-cu"],
  ["Zn", "Zinc", "element-zn"],
  ["Ag", "Silver", "element-ag"],
  ["Au", "Gold", "element-au"],
  ["Hg", "Mercury", "element-hg"],
  ["Sn", "Tin", "element-sn"],
  ["Pb", "Lead", "element-pb"],
  ["Ni", "Nickel", "element-ni"],
  ["Co", "Cobalt", "element-co"],
  ["Cr", "Chromium", "element-cr"],
  ["Mn", "Manganese", "element-mn"],

  // NONMETALS (10)
  ["H", "Hydrogen", "element-h"],
  ["C", "Carbon", "element-c"],
  ["N", "Nitrogen", "element-n"],
  ["O", "Oxygen", "element-o"],
  ["P", "Phosphorus", "element-p"],
  ["S", "Sulfur", "element-s"],
  ["Se", "Selenium", "element-se"],
  ["F", "Fluorine", "element-f"],
  ["Cl", "Chlorine", "element-cl"],
  ["Br", "Bromine", "element-br"],

  // NOBLE GASES (5)
  ["He", "Helium", "element-he"],
  ["Ne", "Neon", "element-ne"],
  ["Ar", "Argon", "element-ar"],
  ["Kr", "Krypton", "element-kr"],
  ["Xe", "Xenon", "element-xe"],

  // METALLOIDS (4)
  ["B", "Boron", "element-b"],
  ["Si", "Silicon", "element-si"],
  ["Ge", "Germanium", "element-ge"],
  ["As", "Arsenic", "element-as"],
];
const categoryElements = {
  Metals: new Set([
    "Li", "Na", "K", "Mg", "Ca", "Al", "Fe", "Cu", "Zn",
    "Ag", "Au", "Hg", "Sn", "Pb", "Ni", "Co", "Cr", "Mn"
  ]),

  Nonmetals: new Set([
    "H", "C", "N", "O", "P", "S", "Se", "F", "Cl", "Br"
  ]),

  "Noble Gases": new Set([
    "He", "Ne", "Ar", "Kr", "Xe"
  ]),

  Metalloids: new Set([
    "B", "Si", "Ge", "As"
  ])
};

const filteredElements =
  selectedCategory === "All"
    ? elements
    : elements.filter(([symbol]) =>
        categoryElements[selectedCategory]?.has(symbol)
      );

const elementDetails = {
  // METALS
  Li: { number: 3, mass: 6.94, category: "Metal", electrons: "2, 1" },
  Na: { number: 11, mass: 22.99, category: "Metal", electrons: "2, 8, 1" },
  K: { number: 19, mass: 39.098, category: "Metal", electrons: "2, 8, 8, 1" },
  Mg: { number: 12, mass: 24.305, category: "Metal", electrons: "2, 8, 2" },
  Ca: { number: 20, mass: 40.078, category: "Metal", electrons: "2, 8, 8, 2" },
  Al: { number: 13, mass: 26.982, category: "Metal", electrons: "2, 8, 3" },
  Fe: { number: 26, mass: 55.845, category: "Metal", electrons: "2, 8, 14, 2" },
  Cu: { number: 29, mass: 63.546, category: "Metal", electrons: "2, 8, 18, 1" },
  Zn: { number: 30, mass: 65.38, category: "Metal", electrons: "2, 8, 18, 2" },
  Ag: { number: 47, mass: 107.868, category: "Metal", electrons: "2, 8, 18, 18, 1" },
  Au: { number: 79, mass: 196.967, category: "Metal", electrons: "2, 8, 18, 32, 18, 1" },
  Hg: { number: 80, mass: 200.592, category: "Metal", electrons: "2, 8, 18, 32, 18, 2" },
  Sn: { number: 50, mass: 118.710, category: "Metal", electrons: "2, 8, 18, 18, 4" },
  Pb: { number: 82, mass: 207.2, category: "Metal", electrons: "2, 8, 18, 32, 18, 4" },
  Ni: { number: 28, mass: 58.693, category: "Metal", electrons: "2, 8, 16, 2" },
  Co: { number: 27, mass: 58.933, category: "Metal", electrons: "2, 8, 15, 2" },
  Cr: { number: 24, mass: 51.996, category: "Metal", electrons: "2, 8, 13, 1" },
  Mn: { number: 25, mass: 54.938, category: "Metal", electrons: "2, 8, 13, 2" },

  // NONMETALS
  H: { number: 1, mass: 1.008, category: "Nonmetal", electrons: "1" },
  C: { number: 6, mass: 12.011, category: "Nonmetal", electrons: "2, 4" },
  N: { number: 7, mass: 14.007, category: "Nonmetal", electrons: "2, 5" },
  O: { number: 8, mass: 15.999, category: "Nonmetal", electrons: "2, 6" },
  P: { number: 15, mass: 30.974, category: "Nonmetal", electrons: "2, 8, 5" },
  S: { number: 16, mass: 32.06, category: "Nonmetal", electrons: "2, 8, 6" },
  Se: { number: 34, mass: 78.971, category: "Nonmetal", electrons: "2, 8, 18, 6" },
  F: { number: 9, mass: 18.998, category: "Nonmetal", electrons: "2, 7" },
  Cl: { number: 17, mass: 35.45, category: "Nonmetal", electrons: "2, 8, 7" },
  Br: { number: 35, mass: 79.904, category: "Nonmetal", electrons: "2, 8, 18, 7" },

  // NOBLE GASES
  He: { number: 2, mass: 4.003, category: "Noble Gas", electrons: "2" },
  Ne: { number: 10, mass: 20.180, category: "Noble Gas", electrons: "2, 8" },
  Ar: { number: 18, mass: 39.948, category: "Noble Gas", electrons: "2, 8, 8" },
  Kr: { number: 36, mass: 83.798, category: "Noble Gas", electrons: "2, 8, 18, 8" },
  Xe: { number: 54, mass: 131.293, category: "Noble Gas", electrons: "2, 8, 18, 18, 8" },

  // METALLOIDS
  B: { number: 5, mass: 10.81, category: "Metalloid", electrons: "2, 3" },
  Si: { number: 14, mass: 28.085, category: "Metalloid", electrons: "2, 8, 4" },
  Ge: { number: 32, mass: 72.630, category: "Metalloid", electrons: "2, 8, 18, 4" },
  As: { number: 33, mass: 74.922, category: "Metalloid", electrons: "2, 8, 18, 5" },
};

const selectedElementInfo = elements.find(
  ([symbol]) => symbol === selectedElement
);

const selectedDetails = selectedElement
  ? elementDetails[selectedElement]
  : null;

    const moleculeList = [
  { formula: "H2O", name: "Water" },
  { formula: "CO2", name: "Carbon Dioxide" },
  { formula: "O2", name: "Oxygen" },
  { formula: "NH3", name: "Ammonia" },
];

  const checkMolecule = () => {
  if (!activeMolecule) {
    showNotification("info", "Choose a Blueprint", "Select a molecule from the library before crafting.");
    return;
  }

  const required = activeMolecule.atoms;
  const allSymbols = new Set([...Object.keys(required), ...Object.keys(atomCounts)]);
  const isCorrect = [...allSymbols].every(
    (symbol) => (atomCounts[symbol] || 0) === (required[symbol] || 0)
  );

  if (!isCorrect) {
    showNotification("warning", "Not Quite Yet!", `Keep crafting ${activeMolecule.name} (${activeMolecule.formula}). Check the element counts and try again.`);
    return;
  }

  if (completed.includes(activeMolecule.name)) {
    showNotification("info", "Already Unlocked!", `${activeMolecule.name} is already in your completed collection.`);
    return;
  }

  setCompleted((previous) => [...previous, activeMolecule.name]);
  setScore((previous) => previous + 10);
  setModelView("2D");
  showNotification("success", "Achievement Unlocked!", `${activeMolecule.name} (${activeMolecule.formula}) crafted successfully! +10 points`);
};

  return (
    <section className="dashboard-card" id="build">
      {notification && (
        <div className={`minecraft-toast ${notification.type}`} role="status" aria-live="polite">
          <div className="toast-icon">{notification.type === "success" ? "★" : notification.type === "warning" ? "!" : "i"}</div>
          <div className="toast-copy">
            <strong>{notification.title}</strong>
            <span>{notification.message}</span>
          </div>
          <button type="button" className="toast-close" aria-label="Dismiss notification" onClick={() => setNotification(null)}>×</button>
        </div>
      )}
      <div className="section-heading">
        <div>
          <span className="eyebrow">INTERACTIVE LABORATORY</span>
          <h2>Build Your Molecule</h2>
          <p>Explore atoms and discover how molecules are formed.</p>
        </div>
        <Atom className="heading-icon" size={35} />
      </div>

      <div className="molecule-content">
        <div className="element-list">
          <h3>Element Blocks</h3>
          <p className="crafting-hint">Choose an element to add to your table.</p>
          <div className="element-categories">
  {["All", "Metals", "Nonmetals", "Noble Gases", "Metalloids"].map(
    (category) => (
      <button
        type="button"
        key={category}
className={`category-button category-${category
  .toLowerCase()
  .replace(" ", "-")} ${
  selectedCategory === category ? "active" : ""
}`}
        onClick={() => setSelectedCategory(category)}
      >
        {category === "All" ? "All Elements" : category}
      </button>
    )
  )}
</div>

          <div className="element-scroll-list">
  {filteredElements.map(([symbol, name, color]) => (
    <button
      type="button"
      key={symbol}
      className={`element-row ${selectedElement === symbol ? "selected" : ""}`}
      onClick={() => setSelectedElement(symbol)}
      style={{
        cursor: "pointer",
        outline: selectedElement === symbol ? "2px solid #8ee66b" : "none"
      }}
    >
      <span className={`element-symbol ${color}`}>{symbol}</span>
      <span>{name}</span>
    </button>
  ))}
</div>
        </div>
{selectedElementInfo && selectedDetails && (
  <div className="element-info-panel">
    <div className="element-info-header">
      <span className={`element-symbol ${selectedElementInfo[2]}`}>
        {selectedElementInfo[0]}
      </span>

      <div>
        <h3>{selectedElementInfo[1]}</h3>
        <p>{selectedDetails.category}</p>
      </div>
    </div>

    <div className="element-info-grid">
      <div className="element-info-item">
        <span>Atomic Number</span>
        <strong>{selectedDetails.number}</strong>
      </div>

      <div className="element-info-item">
        <span>Atomic Mass</span>
        <strong>{selectedDetails.mass} u</strong>
      </div>

      <div className="element-info-item">
        <span>Electron Shells</span>
        <strong>{selectedDetails.electrons}</strong>
      </div>
    </div>
  </div>
)}

<div className="molecule-main-layout">

<div className="molecule-library">
  <h3>Molecule Library</h3>
  <p>Select a molecule to explore.</p>

  <div className="molecule-library-list">
    {molecules.map((molecule) => (
      <button
        key={molecule.name}
        type="button"
        className={
          activeMolecule?.name === molecule.name
            ? "molecule-library-item active"
            : "molecule-library-item"
        }
        onClick={() => {
          setActiveMolecule(molecule);
          setPlacedAtoms([]);
          const requiredAtomTotal = Object.values(molecule.atoms).reduce(
            (total, count) => total + count,
            0
          );
          setIsTableExpanded(requiredAtomTotal > 36);
          setModelView("2D");
        }}
      >
        <strong>{molecule.name}</strong>
        <span>{molecule.formula}</span>
      </button>
    ))}
  </div>
</div>

        <div className="molecule-workspace minecraft-workspace">
          <div className="workspace-top">
  <h3>Molecule Crafting Table</h3>

  <button
    type="button"
    className="table-expand-btn"
    onClick={() => setIsTableExpanded((previous) => !previous)}
    disabled={isTableExpanded && hasAtomsBeyondDefault}
    title={isTableExpanded && hasAtomsBeyondDefault
      ? "Remove atoms from the extra slots before collapsing"
      : "Toggle the crafting table size"}
  >
    {isTableExpanded ? "Collapse Table" : "Expand Table"}
  </button>

  <div className="workspace-info">
    <span className="status">Building Mode</span>
    <span className="score-display">
      <Star size={15} /> Score: {score}
    </span>
  </div>
</div>


          <div className={`crafting-grid ${isTableExpanded ? "expanded" : ""}`}>
  {Array.from({ length: isTableExpanded ? 100 : 36 }).map((_, index) => (
    <div
      className="crafting-slot"
      key={index}
      onClick={() => {
        if (placedAtoms[index]) {
          setPlacedAtoms((previous) =>
            previous.map((atom, i) => i === index ? null : atom)
          );
        } else if (selectedElement) {
          setPlacedAtoms((previous) => {
            const updated = [...previous];
            updated[index] = selectedElement;
            return updated;
          });
        }
      }}
      style={{ cursor: "pointer" }}
    >
      {placedAtoms[index] && (
        <span className={`molecule-atom element-${placedAtoms[index].toLowerCase()}`}>
          {placedAtoms[index]}
        </span>
      )}
    </div>
  ))}
</div>

          <div className="workspace-bottom">
  <span>
  Molecular Formula: <strong>{molecularFormula}</strong>
</span>

  <div className="workspace-actions">
    <button
      className="clear-btn"
      onClick={() => {
        setPlacedAtoms([]);
        setSelectedElement(null);
      }}
    >
      Clear Table
    </button>

    <button
  className="primary-btn small-btn"
  onClick={checkMolecule}
>
  <ChevronRight size={16} /> Complete
</button>
  
  </div>
  </div>

        <div className="completed-panel">
          <h3>Completed Molecules</h3>

          <div className="completed-list">
            {molecules.map((molecule) => (
              <div className="completed-item" key={molecule.name}>
                <span>{molecule.name}</span>

                <span
                  className={
                    completed.includes(molecule.name)
                      ? "completed-status"
                      : "locked-status"
                  }
                >
                  {completed.includes(molecule.name)
                    ? "✓ Completed"
                    : "Locked"}
                </span>
              </div>
            ))}
          </div>
        </div> 
        </div>
      </div>
        {activeMolecule && (
          <MolecularViewer
            key={activeMolecule.name}
            molecule={activeMolecule}
            modelView={modelView}
            setModelView={setModelView}
          />
        )}
    </div>
    </section>
  );
}

function LearnSection() {
  return (
    <section className="dashboard-card" id="learn">
      <div className="section-heading">
        <div>
          <span className="eyebrow">CHEMISTRY KNOWLEDGE</span>
          <h2>Explore Chemistry</h2>
          <p>Learn the concepts behind every molecule.</p>
        </div>
        <BookOpen className="heading-icon" size={35} />
      </div>

      <div className="lesson-grid">
        {[
          ["⚛️", "Chemical Bonding", "Discover how atoms connect."],
          ["🔷", "Ionic Bonding", "Learn about electron transfer."],
          ["🧬", "Covalent Bonding", "Explore shared electrons."],
          ["📐", "Molecular Geometry", "Understand molecular shapes."],
        ].map(([icon, title, description]) => (
          <div className="lesson-card" key={title}>
            <span className="lesson-icon">{icon}</span>
            <h3>{title}</h3>
            <p>{description}</p>
            <a href="#challenges">Explore Lesson <ChevronRight size={15} /></a>
          </div>
        ))}
      </div>
    </section>
  );
}

function Challenges() {
  return (
    <section className="bottom-grid" id="challenges">
      <div className="dashboard-card challenge-card">
        <span className="eyebrow">TEST YOUR KNOWLEDGE</span>
        <Trophy className="trophy-icon" size={40} />
        <h2>Molecule Master</h2>
        <p>Build the molecule shown before time runs out!</p>

        <div className="challenge-preview">
          <div className="challenge-molecule">🔴</div>
          <div>
            <h3>Methane (CH₄)</h3>
            <p>Difficulty: Medium</p>
            <div className="stars">★★★★★</div>
          </div>
        </div>

        <button className="primary-btn">
          <Play size={16} /> Start Challenge
        </button>
      </div>

      <div className="dashboard-card progress-card" id="progress">
        <span className="eyebrow">YOUR ACHIEVEMENTS</span>
        <h2>Your Progress</h2>
        <div className="level-row">
          <strong>Level 3</strong>
          <span>120 / 200 XP</span> 
        </div>
        <div className="progress-track">
          <div className="progress-fill" />
        </div>

        <div className="achievement-grid">
          <div><Trophy /><strong>Beginner</strong><small>Builder</small></div>
          <div><Star /><strong>Bond</strong><small>Expert</small></div>
          <div><Zap /><strong>Molecule</strong><small>Master</small></div>
        </div>
      </div>
    </section>
  );
}

function App() {
  const [activeSection, setActiveSection] = useState("home");

  return (
    <main className="app-layout">
      <Navbar activeSection={activeSection} onNavigate={setActiveSection} />
      <div className="app-main">
        {activeSection === "home" && <Hero onNavigate={setActiveSection} />}
        {activeSection === "build" && <MoleculePreview />}
        {activeSection === "learn" && <LearnSection />}
        {activeSection === "challenges" && <Challenges />}
        {activeSection === "progress" && (
          <section className="dashboard-card progress-section">
            <span className="eyebrow">YOUR CHEMCRAFTER JOURNEY</span>
            <h2>Your Progress</h2>
            <p>Track your chemistry learning achievements here.</p>
          </section>
        )}
      </div>
    </main>
  );
}
export default App;
