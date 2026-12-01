// Keep track of how many shoes have been added to the cart.
let cartCount = 0;

const cartCountText = document.getElementById("cart-count");
const cartButton = document.getElementById("cart-button");
const addButtons = document.querySelectorAll(".add-button");

// Add one item and update the number shown in the header.
addButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    cartCount = cartCount + 1;
    cartCountText.textContent = cartCount;
  });
});

// Show the current cart count when the cart button is clicked.
cartButton.addEventListener("click", function () {
  const itemWord = cartCount === 1 ? "shoe" : "shoes";
  alert("Your cart has " + cartCount + " " + itemWord + ".");
});