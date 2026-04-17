let cart = JSON.parse(localStorage.getItem("cart")) || [];

// SAVE CART
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// DISPLAY CART
function displayCart() {
  let container = document.getElementById("cartContainer");
  if (!container) return;

  container.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    let div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
      <h3>${item.name}</h3>
      <p>Price: ₦${item.price}</p>

      <div class="qty">
        <button onclick="decreaseQty(${index})">-</button>
        <span>${item.qty}</span>
        <button onclick="increaseQty(${index})">+</button>
      </div>

      <button onclick="removeItem(${index})">Remove</button>
    `;

    total += item.price * item.qty;
    container.appendChild(div);
  });

  let totalEl = document.getElementById("totalPrice");
  if (totalEl) {
    totalEl.innerText = "Total: ₦" + total;
  }
}

// INCREASE
function increaseQty(index) {
  cart[index].qty += 1;
  saveCart();
  displayCart();
}

// DECREASE
function decreaseQty(index) {
  if (cart[index].qty > 1) {
    cart[index].qty -= 1;
  }
  saveCart();
  displayCart();
}

// REMOVE
function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  displayCart();
}

// CHECKOUT
function checkout() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;

  if (!name || !email || !phone) {
    alert("Please fill all fields");
    return;
  }

  let message = `Hello Banscore,%0A%0A`;
  message += `Name: ${name}%0A`;
  message += `Email: ${email}%0A`;
  message += `Phone: ${phone}%0A%0A`;
  message += `Order Details:%0A`;

  let total = 0;

  cart.forEach(item => {
    message += `${item.name} x${item.qty} = $${item.price * item.qty}%0A`;
    total += item.price * item.qty;
  });

  message += `%0ATotal: $${total}`;

  let url = `https://wa.me/2347058490598?text=${message}`;
  window.open(url, "_blank");
}

// LOAD
displayCart();