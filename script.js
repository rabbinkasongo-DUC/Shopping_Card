// ------- Fonction pour mettre à jour le prix total -------
function updateTotal() {
  let total = 0;

  // On récupère les produits (les vrais card-body dans les cartes)
  const products = document.querySelectorAll(".card .card-body");

  products.forEach((product) => {
    const unitPrice = Number(
      product.querySelector(".unit-price").textContent.replace(" $", "")
    );
    const quantity = Number(product.querySelector(".quantity").textContent);
    total += unitPrice * quantity;
  });

  document.querySelector(".total").textContent = total + " $";
}

// ----------- MAIN LOGIC --------------

// Boutons "+"
const plusButtons = document.querySelectorAll(".fa-plus-circle");
plusButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    const quantitySpan = this.parentElement.querySelector(".quantity");
    quantitySpan.textContent = Number(quantitySpan.textContent) + 1;
    updateTotal();
  });
});

// Boutons "-"
const minusButtons = document.querySelectorAll(".fa-minus-circle");
minusButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    const quantitySpan = this.parentElement.querySelector(".quantity");
    let qty = Number(quantitySpan.textContent);
    if (qty > 0) {
      quantitySpan.textContent = qty - 1;
      updateTotal();
    }
  });
});

// Boutons poubelle : supprimer toute la carte
const deleteButtons = document.querySelectorAll(".fa-trash-alt");
deleteButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    this.closest(".product").remove();
    updateTotal();
  });
});

// Boutons cœur
const likeButtons = document.querySelectorAll(".fa-heart");
likeButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    this.classList.toggle("liked");
  });
});
