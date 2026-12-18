# Q1

L'état `sombre` est déclaré avec `useState(false)` dans `App.jsx` ; au clic, `setSombre(!sombre)` inverse sa valeur.
React refait le rendu avec `site sombre` ou `site`, et les règles CSS correspondantes changent les couleurs de la page.

# Q2

- La fonction reçoit la liste des plantes

- Elle renvoi un article qui contient l'image, le prix, le nom de la plante...etc

- `map` parcourt tout le tableau `plantes` et retourne un nouveau tableau contenant tous les éléments `<article>` créés ; React les affiche dans `<div className="produits">`.

- `key={plante.id}` donne à React un identifiant unique pour retrouver chaque article lors des mises à jour, afin d'éviter les erreurs ou rendus inutiles.

# Q3

- Arbre des composants :
  - `App` : reçoit aucun prop ; possède `sombre`, affiche le bouton du thème, puis les composants de la page.
    - `Header` : reçoit `sombre` et `basculerTheme` pour afficher le bouton et son état.
      - Logo : aucune prop, ou reçoit seulement le contenu du logo si on le rend réutilisable.
      - Navigation : aucune prop pour les liens fixes actuels.
    - `Hero` : aucune prop pour l'instant, car son texte est fixe.
    - `BoutiquePage`
      - `Boutique`
        - `BoutiqueEntete` : reçoit `nombrePlantes`.
        - `OutilsRecherche` : reçoit éventuellement les valeurs et fonctions de recherche et de filtre.
        - `ListeProduits` : reçoit `plantes` et `libelles`.
          - `CartePlante` : reçoit une `plante` et la fonction `formaterPrix`.
      - `Panier` : reçoit les éléments du panier, leur quantité et le total.
    - `Footer` : aucune prop pour l'instant, car son contenu est fixe.

- Justification de l'emplacement de l'état : `App` est au-dessus de tout le site. Il peut donc donner le thème à tous les composants concernés et centraliser le changement effectué par le bouton. Si `sombre` restait uniquement dans `Header`, les autres composants ne pourraient pas être mis à jour globalement par la même classe CSS.

# N1 - Namine

Le bouton affiche « Thème clair » quand `sombre` est actif, sinon « Thème sombre ».

# N3 - Namine

Chaque carte garde son compteur `nombreJaime` dans son propre état `useState(0)`.

# N4 - Namine

Chaque carte ouvre ou ferme ses détails avec un état local `afficherDetails`.

# F2 - Namine

La recherche et la difficulté sont contrôlées par l'état ; la liste affichée est recalculée avec `filter`.

# F3 - Namine

Sans résultat, un message et « Réinitialiser » remplacent la grille ; le bouton vide la recherche et remet toutes les difficultés.