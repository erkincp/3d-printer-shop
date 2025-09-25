let cart = [];

function addToCart(product, price) {
  cart.push({product, price});
  alert(product + " sepete eklendi!");
  localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCart() {
  let savedCart = localStorage.getItem("cart");
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }

  let cartItemsDiv = document.getElementById("cart-items");
  let cartTotalDiv = document.getElementById("cart-total");
  if (cartItemsDiv && cart.length > 0) {
    cartItemsDiv.innerHTML = "";
    let total = 0;
    cart.forEach(item => {
      let div = document.createElement("div");
      div.textContent = item.product + " - ₺" + item.price;
      cartItemsDiv.appendChild(div);
      total += item.price;
    });
    cartTotalDiv.textContent = "Toplam: ₺" + total;
  } else if (cartItemsDiv) {
    cartItemsDiv.textContent = "Sepetiniz boş.";
  }
}

window.onload = loadCart;