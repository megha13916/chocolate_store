const products = [
  { id: 1, name: "Dark Chocolate", price: 200, img: "assets/images/darkchocolate.png" },
  { id: 2, name: "Milk Chocolate", price: 180, img: "assets/images/milk.png" },
  { id: 3, name: "White Chocolate", price: 220, img: "assets/images/white.png" },
  { id: 4, name: "Nut Chocolate", price: 250, img: "assets/images/nut.png" }
];

let cart = [];

const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const totalPrice = document.getElementById("totalPrice");

// Render products
function displayProducts() {
  products.forEach(p => {
    productList.innerHTML += `
      <div class="card">
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });
}

function addToCart(id) {
  const item = products.find(p => p.id === id);
  cart.push(item);
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    cartItems.innerHTML += `
      <p>${item.name} - ₹${item.price}</p>
    `;
  });

  cartCount.innerText = cart.length;
  totalPrice.innerText = "Total: ₹" + total;
}

// Cart modal
document.getElementById("cartBtn").onclick = () => {
  document.getElementById("cartModal").style.display = "block";
};

document.getElementById("closeCart").onclick = () => {
  document.getElementById("cartModal").style.display = "none";
};

// Order button
document.getElementById("orderBtn").onclick = () => {
  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }
  alert("🎉 Order placed successfully!");
  cart = [];
  updateCart();
  document.getElementById("cartModal").style.display = "none";
};

displayProducts();