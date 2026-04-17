let products = JSON.parse(localStorage.getItem("products")) || [];

let editIndex = -1;

// ADD PRODUCT
function addProduct() {

  let name = document.getElementById("name").value;
  let price = document.getElementById("price").value;
  let desc = document.getElementById("desc").value;
  let category = document.getElementById("category").value;
  let condition = document.getElementById("condition").value;
  let imageFile = document.getElementById("productImage").files[0];
  let topDeal = document.getElementById("topDeal").checked;

  if (!name || !price || !desc) {
    alert("Fill all fields");
    return;
  }

  let saveProduct = (image) => {

    let productData = {
      name,
      price,
      description: desc || "No description available",
      condition: condition || "N/A",
      image: image || "",
      topDeal,
      category: category || "Others"
    };

    if (editIndex === -1) {
      products.push(productData);
    } else {
      products[editIndex] = {
        ...productData,
        image: image || products[editIndex].image
      };
      editIndex = -1;
    }

    localStorage.setItem("products", JSON.stringify(products));

    alert("Saved Successfully!");
    clearForm();
    displayAdminProducts();
  };

  if (imageFile) {
    let reader = new FileReader();
    reader.onload = () => saveProduct(reader.result);
    reader.readAsDataURL(imageFile);
  } else {
    saveProduct(null);
  }
}

// CLEAR FORM
function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("price").value = "";
  document.getElementById("desc").value = "";
  document.getElementById("category").value = "Phone Pouch";
  document.getElementById("condition").value = "";
  document.getElementById("productImage").value = "";
  document.getElementById("topDeal").checked = false;
}

// DISPLAY PRODUCTS
function displayAdminProducts() {

  const container = document.getElementById("adminList");
  if (!container) return;

  container.innerHTML = "";

  products = JSON.parse(localStorage.getItem("products")) || [];

  products.forEach((p, index) => {

    let div = document.createElement("div");
    div.classList.add("admin-card");

    div.innerHTML = `
      <img src="${p.image}" width="80">
      <h4>${p.name}</h4>
      <p>₦${p.price}</p>

      <button onclick="editProduct(${index})">Edit</button>
      <button onclick="deleteProduct(${index})" style="background:red;">Delete</button>
    `;

    container.appendChild(div);
  });
}

// EDIT
function editProduct(index) {

  let p = products[index];

  document.getElementById("name").value = p.name;
  document.getElementById("price").value = p.price;
  document.getElementById("desc").value = p.description || "";
  document.getElementById("category").value = p.category || "Others";
  document.getElementById("condition").value = p.condition || "";
  document.getElementById("topDeal").checked = p.topDeal;

  editIndex = index;
}

// DELETE
function deleteProduct(index) {

  if (!confirm("Are you sure?")) return;

  products.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(products));

  displayAdminProducts();
}

// INIT
displayAdminProducts();