// Sélection de toutes les cartes produits
const cards = document.querySelectorAll('.list-products .card');

// Sélection de l'élément du total
const totalPriceElem = document.querySelector('.total');

// Fonction pour mettre à jour le total
function updateTotal() {
  let total = 0;
  cards.forEach(card => {
    if (!document.body.contains(card)) return; // ignorer les cartes supprimées
    const quantityElem = card.querySelector('.quantity');
    const unitPriceElem = card.querySelector('.unit-price');
    const quantity = parseInt(quantityElem.textContent);
    const price = parseFloat(unitPriceElem.textContent.replace('$', '').trim());
    total += quantity * price;
  });
  totalPriceElem.textContent = total + ' $';
}

// Boucle sur chaque carte pour ajouter les événements
cards.forEach(card => {
  const plusBtn = card.querySelector('.fa-plus-circle');
  const minusBtn = card.querySelector('.fa-minus-circle');
  const quantityElem = card.querySelector('.quantity');
  const trashBtn = card.querySelector('.fa-trash-alt');
  const heartBtn = card.querySelector('.fa-heart');

  // Bouton +
  plusBtn.addEventListener('click', () => {
    quantityElem.textContent = parseInt(quantityElem.textContent) + 1;
    updateTotal();
  });

  // Bouton -
  minusBtn.addEventListener('click', () => {
    const currentQty = parseInt(quantityElem.textContent);
    if (currentQty > 0) {
      quantityElem.textContent = currentQty - 1;
      updateTotal();
    }
  });

  // Supprimer le produit
  trashBtn.addEventListener('click', () => {
    card.parentElement.remove(); // supprime le card-body
    updateTotal();
  });

  // Like
  heartBtn.addEventListener('click', () => {
    heartBtn.classList.toggle('liked');
    heartBtn.style.color = heartBtn.classList.contains('liked') ? 'red' : '';
  });
});

// Calcul initial
updateTotal();

