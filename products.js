function displayProducts() {

  const container = document.getElementById("productSections");
  if (!container) return;

  let products = JSON.parse(localStorage.getItem("products")) || [];

  container.innerHTML = "";

  // GROUP BY CATEGORY
  let grouped = {};

  products.forEach(p => {
    let category = p.category || "Others";

    if (!grouped[category]) {
      grouped[category] = [];
    }

    grouped[category].push(p);
  });

  // CREATE SECTIONS
  for (let category in grouped) {

    let section = document.createElement("div");
    section.classList.add("category-section");

    section.innerHTML = `
      <h3 class="category-title">${category}</h3>
      <div class="category-row"></div>
    `;

    let row = section.querySelector(".category-row");

    grouped[category].forEach(p => {

      let name = p.name || "No name";
      let price = p.price || 0;
      let description = p.description || "No description";
      let condition = p.condition || "N/A";
      let image = p.image || "";

      let card = document.createElement("div");
      card.classList.add("product-card");

      card.innerHTML = `
        <img src="${image}">
        <h3>${name}</h3>
        <p>${description}</p>
        <p><b>₦${price}</b></p>
        <p>Status: ${condition}</p>

        <button onclick="addToCart('${name}', ${price})">
          Add to Cart
        </button>
      `;

      row.appendChild(card);
    });

    container.appendChild(section);
  }
}

// CART SYSTEM + POPUP
function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let existing = cart.find(item => item.name === name);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  const msg = document.getElementById("cartMessage");
  msg.classList.add("show");

  setTimeout(() => {
    msg.classList.remove("show");
  }, 2000);
}

window.addEventListener("load", displayProducts);