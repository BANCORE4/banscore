// =====================
// LOADER (MERGED)
// =====================
window.onload = function () {
  let loader = document.getElementById("loader");

  setTimeout(() => {
    loader.style.opacity = "0";

    setTimeout(() => {
      loader.style.display = "none";
    }, 600);

  }, 1200);
};

// =====================
// MOBILE MENU TOGGLE
// =====================
function toggleMenu() {
  document.querySelector(".navbar").classList.toggle("active");
}

// =====================
// SEARCH SYSTEM (CLICK → DETAILS PAGE FIXED)
// =====================
const searchInput = document.getElementById("searchInput");

const suggestionBox = document.createElement("div");
suggestionBox.id = "suggestions";
document.querySelector(".search-box").appendChild(suggestionBox);

searchInput.addEventListener("keyup", function () {
  let value = this.value.toLowerCase();
  suggestionBox.innerHTML = "";

  if (value === "") {
    suggestionBox.style.display = "none";
    return;
  }

  let storedProducts = JSON.parse(localStorage.getItem("products")) || [];

  let filtered = storedProducts.filter(item =>
    item.name.toLowerCase().includes(value)
  );

  if (filtered.length === 0) {
    suggestionBox.style.display = "none";
    return;
  }

  filtered.forEach(item => {
    let div = document.createElement("div");
    div.textContent = item.name;

    div.onclick = function () {

      const selectedProduct = {
        name: item.name || "No name",
        price: item.price || 0,
        description: item.description || "No description available",
        condition: item.condition || "N/A",
        image: item.image || ""
      };

      localStorage.setItem("selectedProduct", JSON.stringify(selectedProduct));

      window.location.href = "product-details.html";
    };

    suggestionBox.appendChild(div);
  });

  suggestionBox.style.display = "block";
});

// hide dropdown
document.addEventListener("click", function (e) {
  if (!e.target.closest(".search-box")) {
    suggestionBox.style.display = "none";
  }
});

// =====================
// TOP DEALS
// =====================
function displayTopDeals() {

  const container = document.getElementById("topDealsContainer");
  if (!container) return;

  let storedProducts = JSON.parse(localStorage.getItem("products")) || [];

  let topDeals = storedProducts.filter(p => p.topDeal === true);

  container.innerHTML = "";

  if (topDeals.length === 0) {
    container.innerHTML = "<p style='color:aqua; text-align:center;'>No top deals yet</p>";
    return;
  }

  topDeals.forEach(item => {

    let card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
      <img src="${item.image}" style="width:100%; border-radius:10px;">
      <h3>${item.name}</h3>
      <p><b>₦${item.price}</b></p>

      <button onclick="addToCart('${item.name}', ${item.price})">
        Add to Cart
      </button>
    `;

    container.appendChild(card);
  });
}

displayTopDeals();

// =====================
// CART SYSTEM (POPUP FIXED)
// =====================
function addToCart(productName, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let existing = cart.find(item => item.name === productName);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      name: productName,
      price: price,
      qty: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  // ✅ NEW POPUP MESSAGE (replaces alert)
  let msg = document.getElementById("cartMessage");

  if (msg) {
    msg.textContent = "✅ " + productName + " added to cart";
    msg.classList.add("show");

    setTimeout(() => {
      msg.classList.remove("show");
    }, 2000);
  }
}

// =====================
// FADE IN
// =====================
window.addEventListener("load", () => {
  document.body.classList.add("page-loaded");
});

// =====================
// PAGE TRANSITION
// =====================
document.addEventListener("click", function (e) {

  const link = e.target.closest("a");

  if (!link) return;

  const href = link.getAttribute("href");

  if (!href || href.startsWith("http") || href.startsWith("https")) return;

  e.preventDefault();

  document.body.classList.remove("page-loaded");

  setTimeout(() => {
    window.location.href = href;
  }, 300);
});