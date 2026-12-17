import { useState } from "react";
import { formaterPrix } from "../utils/format.js";
const LIBELLES = { facile: "Facile", intermediaire: "Intermédiaire", expert: "Expert" };
function CartePlante({plante}){
  const [nombreJaime, setNombreJaime] = useState(0);
  const [afficherDetails, setAfficherDetails] = useState(false);

  return(    
    <article className="produit" key={plante.id}>
                <div>
                  <div className="produit-image" style={{ backgroundColor: plante.couleur }}></div>
                  <p className="etiquette">{LIBELLES[plante.difficulte]}</p>
                  <h3>{plante.nom}</h3>
                  <p className="nom-latin">{plante.nomLatin}</p>
                  <div className="liens-carte">
                    <button
                      type="button"
                      className="lien-details"
                      onClick={() => setNombreJaime(nombreJaime + 1)}
                    >
                      J’aime ({nombreJaime})
                    </button>
                    <button
                      type="button"
                      className="lien-details"
                      onClick={() => setAfficherDetails(!afficherDetails)}
                    >
                      {afficherDetails ? "Masquer" : "Détails"}
                    </button>
                  </div>
                  {afficherDetails && (
                    <div className="details">
                      <p>Lumière : {plante.lumiere}</p>
                      <p>Arrosage : {plante.arrosage}</p>
                    </div>
                  )}
                </div>
                <div className="produit-bas">
                  <p className="prix">{formaterPrix(plante.prix)}</p>
                  <button type="button" className="bouton-ajouter">Ajouter</button>
                </div>
      </article>
  )



}

export default CartePlante;



