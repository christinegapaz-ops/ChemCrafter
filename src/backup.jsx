import React, { useState } from "react";
import {
  Atom,
  BookOpen,
  Trophy,
  ChartNoAxesColumnIncreasing,
  Search,
  ChevronRight,
  FlaskConical,
  Menu,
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
  return (
    <nav className="navbar">
      <a
        href="#home"
        className="brand"
        onClick={(event) => {
          event.preventDefault();
          onNavigate("home");
        }}
      >
        <span className="brand-icon">🧊</span>
        <span>Chem<span className="cyan">Crafter</span></span>
      </a>

      <div className="nav-links">
        {[
          ["home", "Home"],
          ["build", "Build"],
          ["learn", "Learn"],
          ["challenges", "Challenges"],
          ["progress", "Progress"],
        ].map(([section, label]) => (
          <a
            key={section}
            href={`#${section}`}
            className={activeSection === section ? "active" : ""}
            onClick={(event) => {
              event.preventDefault();
              onNavigate(section);
            }}
          >
            {label}
          </a>
        ))}
      </div>

      <div className="nav-actions">
        <Search size={20} />
        <button className="login-btn">Log In</button>
        <Menu className="mobile-menu" />
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-logo">
            <span>🧊</span>
            <h1>Chem<span>Crafter</span></h1>
          </div>

          <h2>Build Molecules. Explore Bonds.<br />Master Chemistry.</h2>

          <p>
            An interactive learning platform where you can
            simulate chemical bonding, build molecules,
            and discover the building blocks of the world.
          </p>

          <a href="#build" className="primary-btn">
            Start Building <ChevronRight size={21} />
          </a>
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

function MoleculePreview() {
  const [placedAtoms, setPlacedAtoms] = useState([]);
  const [selectedElement, setSelectedElement] = useState(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [activeMolecule, setActiveMolecule] = useState(null);
  const [modelView, setModelView] = useState("2D");
  const atomCounts = placedAtoms.filter(Boolean).reduce((counts, atom) => {
  counts[atom] = (counts[atom] || 0) + 1;
  return counts;
}, {});

const molecularFormula = Object.entries(atomCounts)
  .map(([atom, count]) => `${atom}${count > 1 ? count : ""}`)
  .join("") || "—";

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

  const match = molecules.find((molecule) => {
    return (
      Object.keys(molecule.atoms).every(
        (atom) => atomCounts[atom] === molecule.atoms[atom]
      ) &&
      Object.keys(atomCounts).every(
        (atom) => molecule.atoms[atom] === atomCounts[atom]
      )
    );
  });

  if (!match) {
    alert("Not quite! Try building a different molecule.");
    return;
  }

  if (completed.includes(match.formula)) {
    alert(`${match.name} is already completed!`);
    return;
  }

  setCompleted((previous) => [...previous, match.formula]);
  setScore((previous) => previous + 10);
  setActiveMolecule(match);
  setModelView("2D");
  alert(`Correct! You built ${match.name}! +10 points`);;
};

  return (
    <section className="dashboard-card" id="build">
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
    <div
      key={symbol}
      className="element-row"
      onClick={() => setSelectedElement(symbol)}
      style={{
        cursor: "pointer",
        outline: selectedElement === symbol ? "2px solid #8ee66b" : "none"
      }}
    >
      <span className={`element-symbol ${color}`}>{symbol}</span>
      <span>{name}</span>
    </div>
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
        key={molecule.formula}
        type="button"
        className={
          activeMolecule?.formula === molecule.formula
            ? "molecule-library-item active"
            : "molecule-library-item"
        }
        onClick={() => setActiveMolecule(molecule)}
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

  <div className="workspace-info">
    <span className="status">Building Mode</span>
    <span className="score-display">
      <Star size={15} /> Score: {score}
    </span>
  </div>
</div>


          <div className="crafting-grid">
  {Array.from({ length: 36 }).map((_, index) => (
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
              <div className="completed-item" key={molecule.formula}>
                <span>{molecule.name}</span>

                <span
                  className={
                    completed.includes(molecule.formula)
                      ? "completed-status"
                      : "locked-status"
                  }
                >
                  {completed.includes(molecule.formula)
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
  <div className="molecule-model-panel">
    <div className="model-heading">
      <div>
        <h3>{activeMolecule.name} Model</h3>
        <p>Explore the structure of {activeMolecule.formula}</p>
      </div>

      <div className="model-switch">
        <button
          className={modelView === "2D" ? "active" : ""}
          onClick={() => setModelView("2D")}
        >
          2D Model
        </button>

        <button
          className={modelView === "3D" ? "active" : ""}
          onClick={() => setModelView("3D")}
        >
          3D Model
        </button>
      </div>
    </div>

    <div className="model-display">
      {modelView === "2D" ? (
        <div className="model-2d">
          <p>2D molecular structure will appear here.</p>
        </div>
      ) : (
        <div className="model-3d">
          <p>3D molecular structure will appear here.</p>
        </div>
      )}
    </div>
  </div>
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
        <Trophy className="trophy-icon" size={44} />
        <h2>Molecule Master</h2>
        <p>Build the molecule shown before time runs out!</p>

        <div className="challenge-preview">
          <div className="challenge-molecule">🔴</div>
          <div>
            <h3>Water (H₂O)</h3>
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
  const [activeSection, setActiveSection] = useState("Build");

  return (
    <main className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          ⚡ Chem<span className="cyan">Crafter</span>
        </div>

        <nav className="sidebar-nav">
          <button onClick={() => setActiveSection("Home")}>
            🏠 Home
          </button>

          <button
            className={activeSection === "Build" ? "active" : ""}
            onClick={() => setActiveSection("Build")}
          >
            ⚒️ Build
          </button>

          <button
            className={activeSection === "Learn" ? "active" : ""}
            onClick={() => setActiveSection("Learn")}
          >
            📖 Learn
          </button>

          <button
            className={activeSection === "Challenges" ? "active" : ""}
            onClick={() => setActiveSection("Challenges")}
          >
            🏆 Challenges
          </button>

          <button
            className={activeSection === "Progress" ? "active" : ""}
            onClick={() => setActiveSection("Progress")}
          >
            📊 Progress
          </button>
        </nav>
      </aside>

      <div className="app-main">
        {activeSection === "Home" && <Hero />}

        {activeSection === "Build" && <MoleculePreview />}

        {activeSection === "Learn" && <LearnSection />}

        {activeSection === "Challenges" && <Challenges />}

        {activeSection === "Progress" && (
          <section>
            <h1>Your Progress</h1>
            <p>Track your chemistry learning achievements here.</p>
          </section>
        )}
      </div>
    </main>
  );
}

export default App;
