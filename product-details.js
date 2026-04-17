// =====================
// PRODUCT DETAIL LOAD
// =====================
window.addEventListener("DOMContentLoaded", function () {

  const box = document.getElementById("productBox");

  let product = localStorage.getItem("selectedProduct");

  if (!product) {
    box.innerHTML = `
      <h2>No Product Found</h2>
      <p>Please go back and select a product again.</p>
    `;
    return;
  }

  product = JSON.parse(product);

  const name = product.name || "No name";
  const price = product.price || 0;
  const description = product.description || "No description available";
  const condition = product.condition || "N/A";
  const image = product.image || "";

  box.innerHTML = `
    <img src="${image}">
    <h2>${name}</h2>
    <p class="price">₦${price}</p>
    <p><b>Description:</b> ${description}</p>
    <p><b>Condition:</b> ${condition}</p>

    <button onclick="addToCart('${name}', ${price})">
      Add to Cart
    </button>
  `;
});


// =====================
// SEARCH SYSTEM (FIXED)
// =====================
const searchInput = document.getElementById("searchInput");

if (searchInput) {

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

    let products = JSON.parse(localStorage.getItem("products")) || [];

    let filtered = products.filter(p =>
      p.name.toLowerCase().includes(value)
    );

    if (filtered.length === 0) {
      suggestionBox.style.display = "none";
      return;
    }

    filtered.forEach(item => {

      let div = document.createElement("div");
      div.textContent = item.name;

      div.onclick = function () {

        // ✅ SAVE FULL PRODUCT
        localStorage.setItem("selectedProduct", JSON.stringify(item));

        // ✅ REDIRECT TO DETAIL PAGE
        window.location.href = "product-detail.html"; // ⚠️ change if your file name is different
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
}


// =====================
// CART SYSTEM (POPUP)
// =====================
function addToCart(name, price) {

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let existing = cart.find(item => item.name === name);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  let msg = document.getElementById("cartMessage");

  if (msg) {
    msg.textContent = "✅ " + name + " added to cart";
    msg.classList.add("show");

    setTimeout(() => {
      msg.classList.remove("show");
    }, 2000);
  }
}