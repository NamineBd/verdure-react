import { useState } from "react";
import { plantes } from "./data/plantes.js";
//import { formaterPrix } from "./utils/format.js";
import Hero from "./components/Hero.jsx";
import Footer from "./components/Footer.jsx";
import CartePlante from "./components/CartePlante.jsx";
import Conseil from "./components/Conseil.jsx";
import Bandeau from "./components/Bandeau.jsx"

function App() {
  const [sombre, setSombre] = useState(false);
  const [recherche, setRecherche] = useState("");
  const [difficulte, setDifficulte] = useState("toutes");

  function basculerTheme() {
    setSombre(!sombre);
  }

  function reinitialiserFiltres() {
    setRecherche("");
    setDifficulte("toutes");
  }

  const conseils = [
  {
    titre: "Arroser moins",
    texte: "La plupart des plantes meurent d’un excès d’eau, touchez la terre avant d’arroser."
  },
  {
    titre: "Tourner le pot",
    texte: "Un quart de tour chaque semaine pour une pousse bien droite."
  },
  {
    titre: "Dépoussiérer",
    texte: "Un chiffon humide sur les feuilles, elles captent mieux la lumière."
  }
];

  const texteRecherche = recherche.trim().toLowerCase();
  const plantesAffichees = plantes.filter((plante) => {
    const correspondRecherche =
      plante.nom.toLowerCase().includes(texteRecherche) ||
      plante.nomLatin.toLowerCase().includes(texteRecherche);
    const correspondDifficulte =
      difficulte === "toutes" || plante.difficulte === difficulte;

    return correspondRecherche && correspondDifficulte;
  });

  return (
    <div className={sombre ? "site sombre" : "site"}>
      <header className="header">
        <a href="#" className="logo">Verdure<span>.</span></a>
        <nav>
          <ul className="menu">
            <li><a href="#" className="actif">Accueil</a></li>
            <li><a href="#boutique">Boutique</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </nav>
        <div className="header-actions">
          <button type="button" className="bouton-theme" onClick={basculerTheme}>
            Thème sombre
          </button>
          <a href="#panier" className="bouton bouton-contour">Mon panier</a>
        </div>
      </header>
      <Bandeau message=" Livraison offerte dès 40 € d'achat" />
      <Hero />

      <div className="boutique-page" id="boutique">
        <section className="boutique">
          <div className="boutique-entete">
            <h2>Toutes nos plantes</h2>
            <p className="nb-plantes">
              {plantesAffichees.length} {plantesAffichees.length === 1 ? "plante" : "plantes"}
            </p>
          </div>

          <div className="outils">
            <input
              type="search"
              placeholder="Rechercher une plante…"
              value={recherche}
              onChange={(event) => setRecherche(event.target.value)}
            />
            <select value={difficulte} onChange={(event) => setDifficulte(event.target.value)}>
              <option value="toutes">Toutes les difficultés</option>
              <option value="facile">Facile</option>
              <option value="intermediaire">Intermédiaire</option>
              <option value="expert">Expert</option>
            </select>
          </div>

          <div className="produits">
            {plantesAffichees.length === 0 ? (
              <div className="message-vide">
                <p>Aucune plante ne correspond à votre recherche.</p>
                <button type="button" className="bouton" onClick={reinitialiserFiltres}>
                  Réinitialiser
                </button>
              </div>
            ) : (
              plantesAffichees.map((plante) => (
                <CartePlante key={plante.id} plante={plante} />
              ))
            )}
          </div>
        </section>

        <aside className="panier" id="panier">
          <h2>Mon panier (0)</h2>
          <p className="panier-vide">Votre panier est vide.</p>
          <p className="panier-total">Total : 0,00 €</p>
          <button type="button" className="bouton">Vider le panier</button>
        </aside>
      </div>
      <section>
        {conseils.map((conseil,index) => (
          <Conseil key={index} titre={conseil.titre} texte={conseil.texte} />
        ))}
      </section>
      <Footer />
    </div>
  );
}

export default App;