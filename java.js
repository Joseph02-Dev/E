
// ===================== GESTION DU PANIER =====================
// Le panier sera stocké dans le localStorage du navigateur pour persister entre les pages
// Chaque produit du panier est un objet { nom, prix, image, quantite }

// Fonction pour récupérer le panier depuis le localStorage
function getPanier() {
  // Si le panier n'existe pas, on retourne un tableau vide
  return JSON.parse(localStorage.getItem('panier')) || [];
}

// Fonction pour sauvegarder le panier dans le localStorage
function savePanier(panier) {
  localStorage.setItem('panier', JSON.stringify(panier));
}

// Fonction pour ajouter un produit au panier
function ajouterAuPanier(nom, prix, image) {
  let panier = getPanier();
  // Chercher si le produit existe déjà dans le panier
  let produit = panier.find(p => p.nom === nom);
  if (produit) {
    // Si oui, on augmente la quantité
    produit.quantite += 1;
  } else {
    // Sinon, on ajoute le produit avec quantité 1
    panier.push({ nom, prix, image, quantite: 1 });
  }
  savePanier(panier);
  alert(`${nom} a été ajouté au panier !`);
}

// Fonction pour afficher le panier dans panier.html
function afficherPanier() {
  const panier = getPanier();
  const tbody = document.querySelector('.panier-table tbody');
  const totalDiv = document.querySelector('.panier-total strong');
  
  if (!tbody || !totalDiv) return; // Protection si les éléments n'existent pas
  
  tbody.innerHTML = '';
  let totalGeneral = 0;
  
  panier.forEach((produit, index) => {
    // Calcul du total pour ce produit
    const totalProduit = produit.prix * produit.quantite;
    totalGeneral += totalProduit;
    // Création de la ligne du produit
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><img src="${produit.image}" alt="${produit.nom}" style="width:50px; height:50px; object-fit:cover; border-radius:5px;"></td>
      <td>${produit.nom}</td>
      <td>${produit.prix.toLocaleString()} GNF</td>
      <td><input type="number" min="1" value="${produit.quantite}" data-index="${index}" class="quantite-input" style="width:50px;"></td>
      <td>${totalProduit.toLocaleString()} GNF</td>
      <td><button class="btn supprimer-produit" data-index="${index}">Supprimer</button></td>
    `;
    tbody.appendChild(tr);
  });
  
  // Affichage du total général
  totalDiv.textContent = `Total général : ${totalGeneral.toLocaleString()} GNF`;

  // Ajouter les écouteurs pour la suppression
  document.querySelectorAll('.supprimer-produit').forEach(btn => {
    btn.addEventListener('click', function () {
      const index = parseInt(this.getAttribute('data-index'));
      supprimerProduit(index);
    });
  });

  // Ajouter les écouteurs pour la modification de quantité
  document.querySelectorAll('.quantite-input').forEach(input => {
    input.addEventListener('change', function () {
      const index = parseInt(this.getAttribute('data-index'));
      const nouvelleQuantite = parseInt(this.value);
      modifierQuantite(index, nouvelleQuantite);
    });
  });
}

// Fonction pour supprimer un produit du panier
function supprimerProduit(index) {
  let panier = getPanier();
  panier.splice(index, 1); // Supprime le produit à l'index donné
  savePanier(panier);
  afficherPanier(); // Rafraîchit l'affichage
}

// Fonction pour modifier la quantité d'un produit
function modifierQuantite(index, quantite) {
  let panier = getPanier();
  if (quantite < 1) quantite = 1;
  panier[index].quantite = quantite;
  savePanier(panier);
  afficherPanier();
}
// ===================== CODE PRINCIPAL =====================
// Attendre que le DOM soit complètement chargé avant d'exécuter le code
document.addEventListener("DOMContentLoaded", function () {
  
  // ===================== GESTION DES BOUTONS "AJOUTER AU PANIER" =====================
  // Sélectionner tous les boutons d'ajout au panier
  const boutonsAjouter = document.querySelectorAll('.ajouter-panier');
  console.log('Boutons trouvés:', boutonsAjouter.length); // Debug
  
  boutonsAjouter.forEach(btn => {
    btn.addEventListener('click', function () {
      console.log('Clic sur bouton ajouter au panier'); // Debug
      // Récupérer les infos du produit depuis les attributs data-
      const nom = this.getAttribute('data-nom');
      const prix = parseInt(this.getAttribute('data-prix'));
      const image = this.getAttribute('data-image');
      console.log('Produit à ajouter:', nom, prix, image); // Debug
      ajouterAuPanier(nom, prix, image);
    });
  });

  // ===================== GESTION DES ÉTOILES DE NOTATION =====================
  // Sélectionner tous les conteneurs contenant des étoiles de notation
  const tousLesConteneurs = document.querySelectorAll(".conteneurEtoile");

  // Pour chaque conteneur (par exemple un produit)
  tousLesConteneurs.forEach(conteneur => {
    // Sélectionner toutes les étoiles dans ce conteneur
    const etoiles = conteneur.querySelectorAll(".star");
    // Sélectionner l'élément pour afficher le message de note
    const message = conteneur.querySelector(".note-message");

    // Pour chaque étoile, ajouter un écouteur d'événement "click"
    etoiles.forEach(etoile => {
      etoile.addEventListener("click", function () {
        // Récupérer la valeur de l'étoile cliquée (1 à 5)
        const note = this.getAttribute("data-value");
        // Supprimer la classe active de toutes les étoiles
        etoiles.forEach(e => e.classList.remove("active"));
        // Ajouter la classe active jusqu'à l'étoile cliquée (pour afficher la couleur dorée)
        etoiles.forEach(e => {
          if (e.getAttribute("data-value") <= note) {
            e.classList.add("active");
          }
        });
        // Afficher un message de confirmation
        message.textContent = `Note enregistrée : ${note} étoile(s)`;
      });
    });
  });

  // ===================== GESTION DU MENU MOBILE =====================
  const btnMenu = document.getElementById("idBtnMenu");
  const menuUl = document.querySelector(".classMenu ul");
  if (btnMenu && menuUl) {
    btnMenu.addEventListener("click", function () {
      menuUl.classList.toggle("active");
    });
  }

  // ===================== AFFICHAGE DU PANIER =====================
  // Si on est sur la page panier.html, générer dynamiquement le contenu du panier
  if (window.location.pathname.includes('panier.html')) {
    console.log('Page panier détectée, affichage du panier...'); // Debug
    afficherPanier();
  }
});